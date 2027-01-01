/* ---------- Servizi AI del Collaboratore: qui sta solo ciò che cambia da un servizio all'altro ----------
   Il pannello lavora con un formato comune (quello di Claude); ogni protocollo lo traduce:
   - domanda: dal messaggio comune agli elementi da aggiungere alla conversazione
   - richiesta: percorso, testate e corpo dell'invio
   - evento: un evento dello streaming aggiorna m (blocchi, grezzi, usage, modello, fine, chiuso)
   - risposta: gli elementi da conservare, così come sono arrivati; testo: gli stessi, per una risposta incompleta
   - costo: in dollari
   Prezzi in dollari per milione di token (inviati, ricevuti, riletti dalla cache), dicembre 2026. */
const COLL_MAX = 32000;
// un nuovo blocco di testo non deve attaccarsi al precedente
const collNuovoTesto = m => ({type: 'text', text: m.blocchi.some(b => b.type === 'text' && b.text.trim()) ? '\n\n' : ''});
const collAPrezzo = ([da, a, letti], {nuovi = 0, scritti = 0, riletti = 0, usciti = 0}) => (nuovi * da + scritti * da * 1.25 + riletti * letti + usciti * a) / 1e6;

/* Claude: Messages API */
const PROTOCOLLO_CLAUDE = {
  // senza «anthropic-dangerous-direct-browser-access» l'API rifiuta le richieste che partono da una pagina
  testate: chiave => ({'x-api-key': chiave, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true'}),
  verifica: modello => 'models/' + modello,
  domanda: content => [{role: 'user', content}],
  richiesta: (modello, messages) => ({percorso: 'messages', testate: {'anthropic-beta': 'server-side-fallback-2026-07-01'},
    corpo: {model: modello, max_tokens: COLL_MAX, stream: true, output_config: {effort: 'medium'}, fallbacks: 'default', cache_control: {type: 'ephemeral'}, system: COLL_SISTEMA,
      tools: [{name: COLL_STRUMENTO.nome, description: COLL_STRUMENTO.descrizione, eager_input_streaming: true, input_schema: COLL_STRUMENTO.schema}], messages}}),
  evento(m, e) {
    const b = m.blocchi[e.index];
    if (e.type === 'message_start') { m.modello = e.message.model; Object.assign(m.usage, e.message.usage); }
    else if (e.type === 'content_block_start') { m.blocchi[e.index] = {...e.content_block}; if (e.content_block.type === 'tool_use') m.blocchi[e.index].json = ''; }
    else if (e.type === 'content_block_delta' && b) {
      const d = e.delta;
      if (d.type === 'text_delta') b.text += d.text;
      else if (d.type === 'thinking_delta') b.thinking = (b.thinking || '') + (d.thinking || '');
      else if (d.type === 'signature_delta') b.signature = (b.signature || '') + d.signature;
      else if (d.type === 'input_json_delta') b.json += d.partial_json;
    }
    else if (e.type === 'message_delta') { m.fine = e.delta.stop_reason || m.fine; for (const [k, v] of Object.entries(e.usage || {})) if (v != null) m.usage[k] = v; }
    else if (e.type === 'message_stop') m.chiuso = true;
    else if (e.type === 'error') throw new ErroreColl(`La risposta si è interrotta. Dettaglio: ${e.error?.message || 'errore del servizio'}`);
  },
  risposta: (m, blocchi) => [{role: 'assistant', content: blocchi.map(({json, ...b}) => b)}],
  testo: text => [{role: 'assistant', content: [{type: 'text', text}]}],
  costo(m, modello, prezzi) {
    const tentativi = Array.isArray(m.usage.iterations) && m.usage.iterations.length ? m.usage.iterations : [m.usage];
    return tentativi.reduce((n, u) => n + collAPrezzo(prezzi[u.model || m.modello] || prezzi[modello],
      {nuovi: u.input_tokens, scritti: u.cache_creation_input_tokens, riletti: u.cache_read_input_tokens, usciti: u.output_tokens}), 0);
  }
};

/* ChatGPT e OpenRouter: Responses API, senza conservare la conversazione sul servizio */
const PROTOCOLLO_RESPONSES = {
  testate: chiave => ({authorization: `Bearer ${chiave}`}),
  verifica: modello => 'models/' + modello,
  domanda: content => [...content.filter(b => b.type === 'tool_result').map(b => ({type: 'function_call_output', call_id: b.tool_use_id, output: b.content})),
    {role: 'user', content: content.filter(b => b.type === 'text').map(b => ({type: 'input_text', text: b.text}))}],
  richiesta(modello, input) {
    return {percorso: 'responses', testate: {}, corpo: {model: modello, instructions: COLL_SISTEMA, input, stream: true, store: false, max_output_tokens: COLL_MAX,
      tools: [{type: 'function', name: COLL_STRUMENTO.nome, description: COLL_STRUMENTO.descrizione, parameters: COLL_STRUMENTO.schema, strict: !!this.strict}], ...this.extra}};
  },
  evento(m, e) {
    const i = e.output_index, b = m.blocchi[i], r = e.response;
    if (e.type === 'response.output_item.added') {
      const t = e.item.type;
      m.blocchi[i] = t === 'message' ? collNuovoTesto(m) : t === 'function_call' ? {type: 'tool_use', id: e.item.call_id, json: ''} : {type: 'thinking'};
    }
    else if ((e.type === 'response.output_text.delta' || e.type === 'response.refusal.delta') && b) b.text += e.delta;
    else if (e.type === 'response.function_call_arguments.delta' && b) b.json += e.delta;
    else if (e.type === 'response.output_item.done') {
      m.grezzi[i] = e.item;
      if (b?.type === 'tool_use') { b.id = e.item.call_id; b.json = e.item.arguments; }
    }
    else if (e.type === 'response.completed' || e.type === 'response.incomplete') {
      m.chiuso = true; m.usage = r.usage || {}; m.modello = r.model;
      m.fine = e.type === 'response.incomplete' ? (r.incomplete_details?.reason === 'content_filter' ? 'refusal' : 'max_tokens') : m.blocchi.some(x => x.type === 'tool_use') ? 'tool_use' : 'end_turn';
    }
    else if (e.type === 'response.failed' || e.type === 'error') throw new ErroreColl(`La risposta si è interrotta. Dettaglio: ${r?.error?.message || e.error?.message || e.message || 'errore del servizio'}`);
  },
  // argomenti illeggibili si rispediscono vuoti: l'API vuole sempre un JSON valido
  risposta: m => m.grezzi.filter(Boolean).map(x => { if (x.type === 'function_call') try { JSON.parse(x.arguments); } catch { return {...x, arguments: '{}'}; } return x; }),
  testo(text) {
    return [this.conId ? {type: 'message', role: 'assistant', id: 'msg_' + uid(), status: 'completed', content: [{type: 'output_text', text, annotations: []}]} : {role: 'assistant', content: text}];
  },
  costo(m, modello, prezzi) {
    const u = m.usage, d = u.input_tokens_details || {}, riletti = d.cached_tokens || 0, scritti = d.cache_write_tokens || 0;
    return typeof u.cost === 'number' ? u.cost : prezzi[modello] ? collAPrezzo(prezzi[modello], {nuovi: Math.max(0, (u.input_tokens || 0) - riletti - scritti), scritti, riletti, usciti: u.output_tokens}) : 0;
  }
};

/* Gemini: Interactions API, senza conservare la conversazione sul servizio */
const PROTOCOLLO_GEMINI = {
  testate: chiave => ({'x-goog-api-key': chiave}),
  verifica: modello => 'models/' + modello,
  domanda: content => [...content.filter(b => b.type === 'tool_result').map(b => ({type: 'function_result', name: COLL_STRUMENTO.nome, call_id: b.tool_use_id, result: [{type: 'text', text: b.content}], ...(b.is_error ? {is_error: true} : {})})),
    {type: 'user_input', content: content.filter(b => b.type === 'text').map(b => ({type: 'text', text: b.text}))}],
  richiesta(modello, input) {
    const {additionalProperties, ...parameters} = COLL_STRUMENTO.schema;
    return {percorso: 'interactions?alt=sse', testate: {}, corpo: {model: modello, system_instruction: COLL_SISTEMA, input, stream: true, store: false,
      generation_config: {max_output_tokens: COLL_MAX, thinking_level: 'medium', thinking_summaries: 'none'},
      tools: [{type: 'function', name: COLL_STRUMENTO.nome, description: COLL_STRUMENTO.descrizione, parameters}]}};
  },
  evento(m, e) {
    const i = e.index, g = m.grezzi[i], b = m.blocchi[i], d = e.delta;
    if (e.event_type === 'step.start') {
      const s = m.grezzi[i] = structuredClone(e.step);
      if (s.type === 'model_output') {
        s.content ||= [];
        m.blocchi[i] = collNuovoTesto(m); m.blocchi[i].text += s.content.map(x => x.text || '').join('');
      } else m.blocchi[i] = s.type === 'function_call' ? {type: 'tool_use', id: s.id, json: '', input: s.arguments} : {type: 'thinking'};
    }
    else if (e.event_type === 'step.delta' && g) {
      if (d.type === 'text') {
        b.text += d.text;
        const ultimo = g.content.at(-1);
        if (ultimo?.type === 'text') ultimo.text += d.text; else g.content.push({type: 'text', text: d.text});
      }
      else if (d.type === 'arguments_delta') b.json += d.arguments;
      else if (d.type === 'thought_signature') g.signature = (g.signature || '') + d.signature;
      else if (d.type === 'thought_summary') (g.summary ||= []).push(d.content);
    }
    else if (e.event_type === 'step.stop' && b?.type === 'tool_use' && !b.json) b.json = JSON.stringify(b.input || {});
    else if (e.event_type === 'interaction.completed') {
      const x = e.interaction;
      if (x.status === 'failed' || x.status === 'cancelled') throw new ErroreColl('La risposta si è interrotta per un errore del servizio.');
      m.chiuso = true; m.usage = x.usage || {};
      m.fine = x.status !== 'completed' && x.status !== 'requires_action' ? 'max_tokens' : m.blocchi.some(y => y.type === 'tool_use') ? 'tool_use' : 'end_turn';
    }
    else if (e.event_type === 'error') throw new ErroreColl(`La risposta si è interrotta. Dettaglio: ${e.error?.message || 'errore del servizio'}`);
  },
  risposta: (m, blocchi) => m.grezzi.filter(Boolean).map(x => x.type !== 'function_call' ? x : {...x, arguments: blocchi.find(b => b.id === x.id)?.input || {}}),
  testo: text => [{type: 'model_output', content: [{type: 'text', text}]}],
  costo(m, modello, prezzi) {
    const u = m.usage, riletti = u.total_cached_tokens || 0;
    return collAPrezzo(prezzi[modello], {nuovi: Math.max(0, (u.total_input_tokens || 0) - riletti), riletti, usciti: (u.total_output_tokens || 0) + (u.total_thought_tokens || 0)});
  }
};

/* unaPerModello: i ragionamenti di un modello non valgono per un altro, quindi ogni modello ha la sua conversazione.
   Un indirizzo nuovo va aggiunto anche alla Content-Security-Policy in index.html. */
const COLL_SERVIZI = {
  claude: {
    ...PROTOCOLLO_CLAUDE, nome: 'Claude', ditta: 'Anthropic', api: 'https://api.anthropic.com/v1/', unaPerModello: false, segnaposto: 'sk-ant-…',
    console: ['Claude Console', 'https://platform.claude.com/settings/keys'], paga: 'L’uso è a pagamento e si paga ad Anthropic; è separato dall’abbonamento a claude.ai.',
    consiglio: 'Crea una chiave solo per Arcana, limitata a un workspace, con una scadenza e un limite di spesa.',
    dati: 'I testi inviati arrivano ad Anthropic, che con Claude Opus 5.6 li conserva per 30 giorni.',
    vietata: 'La chiave non è valida, oppure l’organizzazione non ammette richieste dal browser.',
    modelli: {'claude-opus-5-6': 'Claude Opus 5.6 (più capace)', 'claude-sonnet-5-6': 'Claude Sonnet 5.6 (costa la metà)'},
    // comprende i modelli di ripiego
    prezzi: {'claude-opus-5-6': [4, 20, .2], 'claude-opus-5-5': [4, 20, .2], 'claude-opus-5': [5, 25, .5], 'claude-opus-4-8': [5, 25, .5],
      'claude-sonnet-5-6': [2, 10, .1], 'claude-sonnet-5-5': [2, 10, .1], 'claude-sonnet-5': [2, 10, .2]}
  },
  chatgpt: {
    ...PROTOCOLLO_RESPONSES, nome: 'ChatGPT', ditta: 'OpenAI', api: 'https://api.openai.com/v1/', unaPerModello: true, segnaposto: 'sk-…', strict: true, extra: {reasoning: {effort: 'medium'}},
    console: ['piattaforma di OpenAI', 'https://platform.openai.com/api-keys'], paga: 'L’uso è a pagamento e si paga a OpenAI; è separato dall’abbonamento a ChatGPT.',
    consiglio: 'Crea una chiave solo per Arcana, in un progetto dedicato e con un limite di spesa.',
    dati: 'I testi inviati arrivano a OpenAI. Secondo la sua documentazione non servono ad addestrare i modelli, se non lo autorizzi, ma possono restare per un periodo nei registri contro gli abusi.',
    modelli: {'gpt-6.2-sol': 'GPT-6.2 Sol (equilibrato)', 'gpt-6.3-astra': 'GPT-6.3 Astra (più capace, costa quattro volte tanto)', 'gpt-6.1-terra': 'GPT-6.1 Terra (costa la metà di Sol)'},
    prezzi: {'gpt-6.2-sol': [2, 10, .1], 'gpt-6.3-astra': [8, 40, .4], 'gpt-6.1-terra': [1, 5, .05]}
  },
  gemini: {
    ...PROTOCOLLO_GEMINI, nome: 'Gemini', ditta: 'Google', api: 'https://generativelanguage.googleapis.com/v1beta/', unaPerModello: true, segnaposto: 'La tua chiave',
    console: ['Google AI Studio', 'https://aistudio.google.com/api-keys'], paga: 'Usa un progetto Google con la fatturazione attiva: in Europa i termini lo richiedono per le app come questa. È separato dall’abbonamento a Gemini.',
    consiglio: 'Crea una chiave solo per Arcana, in un progetto dedicato, limitata all’API di Gemini e con un limite di spesa.',
    dati: 'I testi inviati arrivano a Google. Con il piano gratuito possono servire a migliorare i suoi prodotti; con la fatturazione attiva no.',
    modelli: {'gemini-4-neon': 'Gemini Neon (equilibrato)', 'gemini-4-carbon': 'Gemini Carbon (più capace)', 'gemini-helium': 'Gemini Helium (costa la metà di Neon)'},
    prezzi: {'gemini-4-neon': [3, 15, .15], 'gemini-4-carbon': [4, 20, .2], 'gemini-helium': [1.5, 7.5, .075]}
  },
  openrouter: {
    ...PROTOCOLLO_RESPONSES, nome: 'OpenRouter', ditta: 'OpenRouter', api: 'https://openrouter.ai/api/v1/', unaPerModello: true, segnaposto: 'sk-or-…', conId: true,
    // solo fornitori che non conservano i testi per addestrare i modelli
    extra: {provider: {data_collection: 'deny'}}, verifica: () => 'key',
    console: ['pagina delle chiavi di OpenRouter', 'https://openrouter.ai/settings/keys'], paga: 'Con una sola chiave usi modelli di molte aziende, tra cui Mistral, DeepSeek e Grok. Si paga a OpenRouter con un credito prepagato.',
    consiglio: 'Crea una chiave solo per Arcana, con un limite di credito e una scadenza.',
    dati: 'I testi inviati passano da OpenRouter e arrivano all’azienda che esegue il modello. Arcana chiede di usare solo aziende che non li raccolgono: per questo qualche modello può non essere disponibile.',
    libero: 'mistralai/mistral-large-4-0', prezzi: {},
    modelli: {'mistralai/mistral-large-4-0': 'Mistral Large 4', 'mistralai/mistral-medium-3-5': 'Mistral Medium 3.5', 'deepseek/deepseek-v4-pro-0813': 'DeepSeek V4 Pro', 'x-ai/grok-4.7': 'Grok 4.7', 'qwen/qwen4-max': 'Qwen4 Max', 'moonshotai/kimi-k3.1-pro': 'Kimi K3.1 Pro'}
  }
};
