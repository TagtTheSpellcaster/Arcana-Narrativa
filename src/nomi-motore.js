/* Arcana Narrativa - motore dei nomi e dei personaggi procedurali.
   Derivato da Officina dei Nomi v3.10.0 (Alessandro Valli). GPL-3.0-or-later.
   Nessun accesso a DOM, file o rete: solo dati e funzioni. L'interfaccia è in app.js.
   Compresso da build.py in un blocco caricato alla prima richiesta. */
const Nomi = (() => {
    const REAL_DB = {
      it: {
        label: "Italiano",
        male: ["Alessandro","Lorenzo","Mattia","Francesco","Leonardo","Andrea","Gabriele","Riccardo","Tommaso","Edoardo","Federico","Davide","Simone","Marco","Luca","Matteo","Giuseppe","Antonio","Giovanni","Pietro","Filippo","Giacomo","Michele","Stefano","Paolo","Nicola","Alberto","Daniele","Emanuele","Claudio","Roberto","Fabio","Enrico","Diego","Christian","Samuele","Alessio","Giorgio","Vincenzo","Carlo","Salvatore","Luigi","Raffaele","Dario","Ettore","Bruno","Cesare","Sergio","Massimo","Domenico","Angelo","Vittorio","Fabrizio","Maurizio","Giulio","Piero","Flavio","Aldo","Guglielmo","Enea","Iacopo","Mirko","Sandro","Renato","Umberto","Valerio","Damiano","Aurelio","Ruggero","Corrado","Ezio","Tiziano","Nello","Remo","Ottavio","Guido","Silvio","Mariano","Arturo","Camillo","Fulvio","Lucio","Mario","Nino","Franco","Giancarlo","Gianluca","Gianmarco","Pierluigi","Rocco","Sebastiano","Vito","Zeno","Amedeo","Arnaldo","Bindo","Ciro","Dante","Elio","Fausto","Gino","Ivan"],
        female: ["Sofia","Giulia","Aurora","Alice","Ginevra","Emma","Giorgia","Greta","Beatrice","Anna","Chiara","Sara","Martina","Camilla","Vittoria","Ludovica","Noemi","Alessia","Francesca","Elena","Matilde","Arianna","Viola","Bianca","Marta","Laura","Silvia","Valentina","Federica","Roberta","Ilaria","Caterina","Serena","Michela","Cristina","Monica","Paola","Lucia","Teresa","Rosa","Giovanna","Margherita","Adele","Agnese","Ambra","Angelica","Anita","Annalisa","Asia","Azzurra","Barbara","Benedetta","Carlotta","Carolina","Cecilia","Cinzia","Clara","Claudia","Clelia","Costanza","Daniela","Debora","Diana","Diletta","Domenica","Donatella","Eleonora","Elisa","Elisabetta","Emanuela","Enrica","Erica","Ester","Eva","Fabiana","Fabiola","Fiamma","Filippa","Flavia","Flora","Gaia","Gemma","Giada","Gigliola","Gloria","Grazia","Ida","Ilary","Immacolata","Ines","Irene","Iris","Isabella","Lavinia","Lea","Leda","Letizia","Lia","Lidia","Liliana","Linda","Lisa","Loredana","Lorena","Luana","Lucrezia"],
        surnames: ["Rossi","Russo","Ferrari","Esposito","Bianchi","Romano","Colombo","Ricci","Marino","Greco","Bruno","Gallo","Conti","De Luca","Mancini","Costa","Giordano","Rizzo","Lombardi","Moretti","Barbieri","Fontana","Santoro","Mariani","Rinaldi","Caruso","Ferrara","Galli","Martini","Leone","Longo","Gentile","Martinelli","Vitale","Lombardo","Serra","Coppola","De Santis","D'Angelo","Marchetti","Parisi","Villa","Conte","Ferraro","Gatti","Riva","Fabbri","Testa","Grassi","Pellegrini","Monti","Sartori","Valentini","Rizzi","Cattaneo","Bellini","Ferrante","Piras","Mazza"],
        geo: {
          citta: ["Roma","Milano","Napoli","Torino","Palermo","Genova","Bologna","Firenze","Bari","Catania","Venezia","Verona","Messina","Padova","Trieste","Brescia","Parma","Modena","Matera"],
          cittadina: ["Lucca","Siena","Pisa","Assisi","Orvieto","Tivoli","San Gimignano","Volterra","Cortona","Urbino","Spoleto","Mantova","Cremona","Pavia","Arezzo"],
          villaggio: ["Pitigliano","Civita di Bagnoregio","Alberobello","Portofino","Vernazza","Manarola","Monteriggioni","Montalcino","Pienza","Castelluccio","Bobbio","Brisighella"],
          fiume: ["Tevere","Po","Arno","Adige","Ticino","Adda","Piave","Volturno","Brenta","Ombrone","Reno","Tanaro","Isonzo","Tagliamento"],
          lago: ["Lago di Garda","Lago Maggiore","Lago di Como","Lago Trasimeno","Lago di Bolsena","Lago d'Iseo","Lago di Bracciano","Lago d'Orta","Lago di Vico","Lago di Varano"],
          montagna: ["Monte Bianco","Monte Rosa","Cervino","Gran Sasso","Etna","Vesuvio","Marmolada","Ortles","Bernina","Monviso","Monte Amiata","Majella"],
          foresta: ["Foresta Umbra","Foresta del Cansiglio","Foreste Casentinesi","Bosco della Ficuzza","Selva di Val Gardena","Foresta di Tarvisio","Bosco di Capodimonte"],
          regione: ["Toscana","Lombardia","Veneto","Piemonte","Sicilia","Sardegna","Emilia","Umbria","Marche","Puglia","Calabria","Campania","Liguria","Lazio","Abruzzo"],
          isola: ["Sicilia","Sardegna","Elba","Capri","Ischia","Procida","Lipari","Pantelleria","Lampedusa","Ponza","Giglio","Capraia","La Maddalena"]
        }
      },
      fr: {
        label: "Francese",
        male: ["Gabriel","Léo","Raphaël","Arthur","Louis","Lucas","Adam","Jules","Hugo","Maël","Liam","Noah","Paul","Ethan","Tiago","Sacha","Gabin","Nolan","Aaron","Tom","Nathan","Théo","Mathis","Enzo","Clément","Antoine","Baptiste","Maxime","Alexandre","Julien","Nicolas","Thomas","Romain","Pierre","Henri","Charles","Jacques","François","Adrien","Alain","Albert","Alexis","André","Armand","Arnaud","Auguste","Aurélien","Axel","Bastien","Benjamin","Benoît","Bernard","Bertrand","Bruno","Cédric","Christophe","Claude","Corentin","Cyril","Damien","Daniel","David","Denis","Didier","Dorian","Dylan","Édouard","Élie","Émile","Emmanuel","Éric","Étienne","Fabien","Fabrice","Félix","Fernand","Florent","Florian","Franck","Frédéric","Gaël","Gaspard","Gauthier","Georges","Gérard","Gilbert","Gilles","Grégoire","Guillaume","Gustave","Guy","Hector","Hervé","Hippolyte","Hubert","Igor","Isidore","Jean","Jérémie","Jérôme","Joël","Jordan"],
        female: ["Jade","Louise","Emma","Alice","Ambre","Lina","Rose","Chloé","Mia","Léa","Anna","Mila","Julia","Romy","Lou","Inès","Zoé","Agathe","Jeanne","Iris","Juliette","Eva","Manon","Camille","Sarah","Clara","Lucie","Léonie","Charlotte","Marie","Sophie","Céline","Claire","Élodie","Aurélie","Hélène","Isabelle","Margaux","Adèle","Adeline","Adrienne","Agnès","Aimée","Albane","Alexandra","Aline","Alix","Amandine","Amélie","Anaïs","Andrée","Angèle","Angélique","Anne","Annette","Antoinette","Apolline","Ariane","Armelle","Astrid","Aude","Audrey","Augustine","Aurore","Axelle","Béatrice","Bénédicte","Bernadette","Berthe","Blanche","Blandine","Brigitte","Capucine","Carine","Carole","Caroline","Catherine","Cécile","Céleste","Célia","Chantal","Christelle","Christiane","Christine","Clarisse","Claudine","Clémence","Clémentine","Colette","Coline","Constance","Coralie","Corinne","Danielle","Daphné","Delphine","Denise","Diane","Dominique"],
        surnames: ["Martin","Bernard","Thomas","Petit","Robert","Richard","Durand","Dubois","Moreau","Laurent","Simon","Michel","Lefebvre","Leroy","Roux","David","Bertrand","Morel","Fournier","Girard","Bonnet","Dupont","Lambert","Fontaine","Rousseau","Vincent","Muller","Lefèvre","Faure","André","Mercier","Blanc","Guérin","Boyer","Garnier","Chevalier","Lemaire","Marchand","Dumont","Lefort","Renard","Gauthier","Faivre","Renaud","Barbier","Giraud","Roche","Picard","Roger","Colin","Vidal"],
        geo: {
          citta: ["Paris","Marseille","Lyon","Toulouse","Nice","Nantes","Strasbourg","Montpellier","Bordeaux","Lille","Rennes","Reims","Toulon","Grenoble","Dijon"],
          cittadina: ["Annecy","Colmar","Aix-en-Provence","Avignon","Carcassonne","Saint-Malo","Chartres","Arles","Bayonne","Biarritz","Cannes","Vichy","Blois","Honfleur"],
          villaggio: ["Gordes","Riquewihr","Eguisheim","Rocamadour","Collonges-la-Rouge","Conques","Beynac","Èze","Domme","Sainte-Eulalie","Lourmarin"],
          fiume: ["Seine","Loire","Rhône","Garonne","Rhin","Dordogne","Saône","Meuse","Moselle","Marne","Somme","Vienne","Lot"],
          lago: ["Lac d'Annecy","Lac du Bourget","Lac Léman","Lac de Serre-Ponçon","Lac de Sainte-Croix","Lac de Gérardmer","Étang de Thau","Lac d'Aiguebelette"],
          montagna: ["Mont Blanc","Barre des Écrins","Vignemale","Pic du Midi","Puy de Dôme","Mont Ventoux","Grand Ballon","Puy de Sancy","Mont Aiguille"],
          foresta: ["Forêt de Fontainebleau","Forêt de Brocéliande","Forêt de Rambouillet","Forêt de Compiègne","Forêt d'Orléans","Bois de Boulogne","Forêt de Tronçais"],
          regione: ["Bretagne","Normandie","Provence","Aquitaine","Bourgogne","Alsace","Lorraine","Auvergne","Savoie","Champagne","Touraine","Périgord"],
          isola: ["Corse","Île de Ré","Île d'Oléron","Belle-Île","Noirmoutier","Porquerolles","Île de Bréhat","Île d'Yeu","Ouessant","Saint-Barthélemy"]
        }
      },
      en: {
        label: "Inglese",
        male: ["Oliver","George","Arthur","Noah","Muhammad","Leo","Oscar","Harry","Archie","Henry","Charlie","Jack","Freddie","Theo","Alfie","Jacob","William","James","Edward","Thomas","Alexander","Daniel","Samuel","Benjamin","Lucas","Matthew","Joseph","David","Michael","John","Robert","Richard","Charles","Peter","Simon","Andrew","Christopher","Nathan","Aaron","Adam","Adrian","Aiden","Alan","Albert","Alec","Alex","Alfred","Alistair","Anthony","Arnold","Ashley","Austin","Barnaby","Barry","Basil","Ben","Benedict","Bernard","Billy","Blake","Bradley","Brandon","Brian","Bruce","Caleb","Callum","Calvin","Cameron","Carl","Cecil","Cedric","Christian","Clarence","Clark","Clifford","Clive","Colin","Connor","Conrad","Craig","Curtis","Cyril","Dale","Damian","Darren","Dean","Declan","Dennis","Derek","Desmond","Dominic","Donald","Douglas","Duncan","Dylan","Edgar","Edmund","Edwin","Eli","Elijah","Elliot","Ellis","Eric","Ernest","Ethan"],
        female: ["Olivia","Amelia","Isla","Ava","Mia","Ivy","Lily","Isabella","Rosie","Sophia","Grace","Freya","Willow","Florence","Emily","Ella","Poppy","Evie","Elsie","Charlotte","Evelyn","Sienna","Sofia","Daisy","Phoebe","Lucy","Alice","Hannah","Eleanor","Emma","Sarah","Jessica","Laura","Claire","Victoria","Elizabeth","Margaret","Catherine","Abigail","Ada","Adelaide","Adele","Agnes","Aileen","Alana","Alexandra","Alexis","Alicia","Alison","Allison","Amanda","Amber","Amy","Andrea","Angela","Ann","Anna","Annabel","Anne","Annie","April","Arabella","Aria","Ariana","Ashley","Audrey","Autumn","Barbara","Beatrice","Becky","Belinda","Bella","Bernadette","Beth","Bethany","Betty","Beverly","Bianca","Bonnie","Brenda","Bridget","Brittany","Brooke","Caitlin","Camila","Carla","Carly","Carol","Caroline","Carolyn","Carrie","Cassandra","Cecilia","Celia","Chelsea","Cheryl","Chloe","Christina","Christine"],
        surnames: ["Smith","Jones","Taylor","Brown","Williams","Wilson","Johnson","Davies","Robinson","Wright","Thompson","Evans","Walker","White","Roberts","Green","Hall","Wood","Jackson","Clarke","Patel","Khan","Lewis","James","Phillips","Mason","Mitchell","Rose","Davis","Rodriguez","Cox","Alexander","Ward","Turner","Harris","Cooper","King","Bennett","Carter","Collins","Edwards","Foster","Gray","Hughes","Morgan","Parker","Reed","Russell","Stewart","Woodward","Brooks","Bishop"],
        geo: {
          citta: ["London","Birmingham","Manchester","Glasgow","Liverpool","Bristol","Sheffield","Leeds","Edinburgh","New York","Chicago","Boston","Seattle","Austin","Toronto"],
          cittadina: ["Bath","Oxford","Cambridge","York","Stratford","Canterbury","Chester","Salisbury","Durham","Winchester","Brighton","Salem","Burlington"],
          villaggio: ["Bibury","Bourton-on-the-Water","Castle Combe","Lacock","Rye","Clovelly","Grassington","Stow-on-the-Wold","Woodstock","Ambleside","Haworth","Portree"],
          fiume: ["Thames","Severn","Trent","Mersey","Tyne","Clyde","Avon","Hudson","Mississippi","Colorado","Columbia","Potomac","Missouri"],
          lago: ["Loch Ness","Loch Lomond","Windermere","Lake Superior","Lake Michigan","Lake Huron","Lake Erie","Lake Ontario","Lake Tahoe","Crater Lake"],
          montagna: ["Ben Nevis","Scafell Pike","Snowdon","Mount Rainier","Mount Hood","Pikes Peak","Mount Whitney","Denali","Mount Shasta","Grand Teton"],
          foresta: ["Sherwood Forest","New Forest","Epping Forest","Forest of Dean","Redwood Forest","Olympic National Forest","Tongass National Forest","Coconino National Forest"],
          regione: ["Yorkshire","Cornwall","Devon","Kent","Sussex","Cumbria","Highlands","New England","Midwest","Appalachia","Cascadia","Cotswolds","Lake District"],
          isola: ["Isle of Wight","Isle of Skye","Isle of Man","Anglesey","Arran","Mull","Orkney","Shetland","Jersey","Guernsey","Nantucket","Maui"]
        }
      },
      de: {
        label: "Tedesco",
        male: ["Noah","Matteo","Elias","Finn","Leon","Theo","Paul","Emil","Luca","Henry","Maximilian","Felix","Jonas","Lukas","Anton","Liam","Jakob","Oskar","Julian","Moritz","David","Philipp","Alexander","Niklas","Tim","Jan","Tobias","Florian","Simon","Stefan","Christian","Andreas","Michael","Thomas","Markus","Martin","Matthias","Sebastian","Wolfgang","Aaron","Achim","Adam","Adrian","Albert","Albrecht","Alex","Alfred","Alois","Andre","Ansgar","Armin","Arne","Arno","Arthur","August","Axel","Bastian","Ben","Benedikt","Benjamin","Bernd","Bernhard","Berthold","Björn","Bodo","Bruno","Carl","Carsten","Christoph","Claus","Clemens","Cornelius","Daniel","Dennis","Detlef","Dieter","Dietmar","Dietrich","Dirk","Dominik","Eberhard","Eckhard","Edgar","Edmund","Eduard","Egon","Ekkehard","Elmar","Emanuel","Engelbert","Erich","Ernst","Erwin","Eugen","Ewald","Fabian","Falk","Ferdinand","Frank"],
        female: ["Emilia","Mia","Sophia","Emma","Hannah","Lina","Mila","Ella","Leni","Clara","Marie","Lea","Lia","Ida","Maja","Frieda","Anna","Luisa","Amelie","Mathilda","Johanna","Sophie","Greta","Charlotte","Nele","Laura","Julia","Sarah","Lena","Katharina","Lisa","Jana","Franziska","Miriam","Sandra","Sabine","Petra","Andrea","Birgit","Ingrid","Adelheid","Agnes","Alexandra","Alice","Alina","Alma","Amalia","Anastasia","Angelika","Anja","Anke","Annemarie","Annette","Antje","Antonia","Astrid","Barbara","Beate","Beatrice","Berta","Bettina","Bianca","Brigitte","Britta","Carina","Carla","Carmen","Carola","Carolin","Christa","Christiane","Christina","Christine","Claudia","Clementine","Constanze","Cordula","Corinna","Cornelia","Dagmar","Daniela","Diana","Dora","Doris","Dorothea","Edeltraud","Edith","Elena","Elfriede","Elisabeth","Elke","Ellen","Elsa","Else","Emilie","Erika","Erna","Esther","Eva","Evelyn"],
        surnames: ["Müller","Schmidt","Schneider","Fischer","Weber","Meyer","Wagner","Becker","Schulz","Hoffmann","Schäfer","Koch","Bauer","Richter","Klein","Wolf","Schröder","Neumann","Schwarz","Zimmermann","Braun","Krüger","Hofmann","Hartmann","Lange","Schmitt","Werner","Schmitz","Krause","Meier","Lehmann","Schmid","Schulze","Maier","Köhler","Herrmann","König","Schumacher","Vogel","Friedrich","Keller","Günther","Frank","Berger","Winkler","Lorenz","Baumann","Albrecht","Kaiser","Fuchs","Pfeiffer","Jäger"],
        geo: {
          citta: ["Berlin","Hamburg","München","Köln","Frankfurt","Stuttgart","Düsseldorf","Leipzig","Dortmund","Essen","Bremen","Dresden","Hannover","Nürnberg"],
          cittadina: ["Heidelberg","Freiburg","Lübeck","Tübingen","Weimar","Bamberg","Würzburg","Regensburg","Konstanz","Passau","Potsdam","Göttingen"],
          villaggio: ["Rothenburg","Quedlinburg","Cochem","Meersburg","Dinkelsbühl","Mittenwald","Garmisch","Wernigerode","Rüdesheim","Monschau","Bacharach"],
          fiume: ["Rhein","Elbe","Donau","Main","Weser","Mosel","Neckar","Isar","Spree","Oder","Inn","Saale","Havel"],
          lago: ["Bodensee","Chiemsee","Starnberger See","Müritz","Königssee","Tegernsee","Ammersee","Schliersee","Titisee","Eibsee","Schweriner See"],
          montagna: ["Zugspitze","Watzmann","Brocken","Feldberg","Nebelhorn","Großer Arber","Fichtelberg","Kahlenberg","Wendelstein","Höllentalspitze"],
          foresta: ["Schwarzwald","Bayerischer Wald","Thüringer Wald","Spreewald","Teutoburger Wald","Pfälzerwald","Odenwald","Harz","Westerwald"],
          regione: ["Bayern","Sachsen","Hessen","Baden","Schwaben","Franken","Allgäu","Pfalz","Westfalen","Holstein","Thüringen","Brandenburg"],
          isola: ["Rügen","Usedom","Sylt","Fehmarn","Norderney","Borkum","Amrum","Föhr","Helgoland","Mainau","Reichenau","Langeoog"]
        }
      },
      es: {
        label: "Spagnolo",
        male: ["Hugo","Mateo","Martín","Lucas","Leo","Daniel","Alejandro","Manuel","Pablo","Álvaro","Adrián","Enzo","Mario","Diego","David","Oliver","Marcos","Thiago","Marco","Álex","Javier","Izan","Bruno","Miguel","Antonio","Carlos","Jorge","Sergio","Juan","Pedro","Rafael","Fernando","Luis","Francisco","Rubén","Iván","Víctor","Alberto","Gonzalo","Aarón","Abel","Adolfo","Agustín","Aitor","Alfonso","Alfredo","Alonso","Amadeo","Andrés","Ángel","Aníbal","Armando","Arnaldo","Arturo","Asier","Augusto","Aureliano","Bartolomé","Bautista","Benjamín","Bernardo","Blas","Borja","Brais","Camilo","César","Clemente","Cristian","Cristóbal","Damián","Darío","Domingo","Eduardo","Elías","Eloy","Emilio","Enrique","Eric","Ernesto","Esteban","Eugenio","Eusebio","Ezequiel","Fabián","Federico","Felipe","Félix","Fermín","Fidel","Gabriel","Gaspar","Gerardo","Germán","Gilberto","Gregorio","Guillermo","Gustavo","Héctor","Hernán"],
        female: ["Lucía","Sofía","Martina","María","Julia","Paula","Valeria","Emma","Daniela","Carla","Alba","Noa","Alma","Sara","Carmen","Vega","Lara","Mia","Valentina","Olivia","Claudia","Jimena","Lola","Chloe","Aitana","Abril","Ana","Laia","Triana","Candela","Alejandra","Elena","Irene","Marta","Nuria","Cristina","Laura","Beatriz","Isabel","Rosa","Adela","Adelaida","Adriana","Águeda","Ainhoa","Alicia","Almudena","Amalia","Amanda","Amparo","Andrea","Ángela","Ángeles","Antonia","Araceli","Ariadna","Asunción","Aurora","Bárbara","Belén","Begoña","Blanca","Camila","Caridad","Carlota","Carolina","Catalina","Cecilia","Celia","Clara","Concepción","Consuelo","Coral","Covadonga","Dalia","Diana","Dolores","Edurne","Elisa","Elvira","Emilia","Encarnación","Erica","Esmeralda","Esperanza","Estela","Ester","Estrella","Eugenia","Eva","Fabiola","Fátima","Felisa","Fernanda","Flora","Francisca","Gabriela","Gema","Gloria","Gracia"],
        surnames: ["García","Rodríguez","González","Fernández","López","Martínez","Sánchez","Pérez","Gómez","Martín","Jiménez","Ruiz","Hernández","Díaz","Moreno","Muñoz","Álvarez","Romero","Alonso","Gutiérrez","Navarro","Torres","Domínguez","Vázquez","Ramos","Gil","Ramírez","Serrano","Blanco","Molina","Morales","Suárez","Ortega","Delgado","Castro","Ortiz","Rubio","Cabrera","Santos","Iglesias","Medina","Cortés","Castillo","Flores","Herrera","Méndez","Vega","Cruz","Reyes","Fuentes","Campos"],
        geo: {
          citta: ["Madrid","Barcelona","Valencia","Sevilla","Zaragoza","Málaga","Murcia","Palma","Bilbao","Alicante","Córdoba","Valladolid","Granada","Oviedo"],
          cittadina: ["Toledo","Salamanca","Segovia","Ávila","Cuenca","Cáceres","Mérida","Girona","Tarragona","Burgos","León","Santiago de Compostela","San Sebastián"],
          villaggio: ["Ronda","Frigiliana","Mijas","Albarracín","Cudillero","Comillas","Cadaqués","Besalú","Pedraza","Setenil de las Bodegas","Mojácar","Vejer de la Frontera"],
          fiume: ["Ebro","Tajo","Duero","Guadiana","Guadalquivir","Júcar","Segura","Miño","Turia","Genil","Pisuerga","Sil","Bidasoa"],
          lago: ["Lago de Sanabria","Lago de Banyoles","Lagunas de Ruidera","Lago Enol","Lago Ercina","Laguna Negra","Albufera","Mar Menor","Lago de Carucedo"],
          montagna: ["Teide","Mulhacén","Aneto","Veleta","Posets","Monte Perdido","Peña Vieja","Torre Cerredo","Almanzor","Pica d'Estats","Puig Major"],
          foresta: ["Selva de Irati","Bosque de Muniellos","Parque de Ordesa","Hayedo de Montejo","Fragas do Eume","Pinar de Valsaín","Bosque de Oma"],
          regione: ["Andalucía","Cataluña","Galicia","Asturias","Cantabria","Aragón","Navarra","Rioja","Castilla","Extremadura","Murcia","Valencia"],
          isola: ["Mallorca","Menorca","Ibiza","Formentera","Tenerife","Gran Canaria","Lanzarote","Fuerteventura","La Palma","La Gomera","El Hierro"]
        }
      },
      pt: {
        label: "Portoghese",
        male: ["Santiago","João","Francisco","Afonso","Duarte","Lourenço","Tomás","Gabriel","Miguel","Martim","Rodrigo","Salvador","Rafael","Diogo","Pedro","Vicente","Guilherme","Gustavo","Vasco","Tiago","Gonçalo","Lucas","Mateus","Henrique","Manuel","António","José","Carlos","Paulo","Rui","Bruno","André","Nuno","Filipe","Sérgio","Jorge","Ricardo","Luís","Daniel","Eduardo","Abel","Adão","Adelino","Adriano","Agostinho","Alberto","Alexandre","Alfredo","Álvaro","Amadeu","Américo","Amílcar","Aníbal","Anselmo","Armando","Arnaldo","Artur","Augusto","Aurélio","Baltazar","Belmiro","Benedito","Benjamim","Bernardo","Brás","Caetano","Camilo","Cândido","César","Cláudio","Cristiano","Cristóvão","Damião","Dario","David","Dinis","Domingos","Edgar","Elias","Elísio","Emanuel","Emílio","Ernesto","Estêvão","Eugénio","Eurico","Eusébio","Evaristo","Fábio","Fausto","Feliciano","Félix","Fernando","Fidel","Flávio","Gaspar","Geraldo","Germano","Gil"],
        female: ["Maria","Leonor","Matilde","Beatriz","Carolina","Mariana","Ana","Inês","Sofia","Margarida","Lara","Laura","Alice","Joana","Clara","Diana","Madalena","Francisca","Eva","Íris","Marta","Helena","Camila","Luísa","Catarina","Rita","Sara","Teresa","Patrícia","Sílvia","Cláudia","Susana","Raquel","Andreia","Daniela","Filipa","Bárbara","Isabel","Rosa","Júlia","Adelaide","Adele","Adélia","Adriana","Ágata","Albertina","Alda","Alexandra","Alzira","Amália","Amanda","Amélia","Anabela","Andressa","Angélica","Antónia","Apolónia","Ariadna","Arminda","Assunção","Augusta","Aurora","Berta","Bianca","Branca","Brigite","Bruna","Cândida","Carla","Carlota","Carmelita","Carminho","Carola","Cecília","Célia","Celeste","Cíntia","Clarisse","Conceição","Constança","Cora","Cristina","Dalila","Débora","Deolinda","Dina","Dora","Dulce","Edite","Eduarda","Elaine","Elenice","Elisa","Elisabete","Elvira","Ema","Emília","Érica","Ermelinda","Esmeralda"],
        surnames: ["Silva","Santos","Ferreira","Pereira","Oliveira","Costa","Rodrigues","Martins","Jesus","Sousa","Fernandes","Gonçalves","Gomes","Lopes","Marques","Alves","Almeida","Ribeiro","Pinto","Carvalho","Teixeira","Moreira","Correia","Mendes","Nunes","Soares","Vieira","Monteiro","Cardoso","Rocha","Raposo","Neves","Coelho","Cruz","Cunha","Pires","Ramos","Machado","Azevedo","Barbosa","Moura","Batista","Melo","Cavalcanti","Freitas","Dias","Barros","Faria","Borges","Lima","Carneiro"],
        geo: {
          citta: ["Lisboa","Porto","Vila Nova de Gaia","Amadora","Braga","Funchal","Coimbra","Setúbal","Almada","Aveiro","Faro","Évora","Guimarães","Leiria"],
          cittadina: ["Sintra","Cascais","Viseu","Viana do Castelo","Lagos","Portimão","Tavira","Tomar","Bragança","Guarda","Santarém","Castelo Branco","Nazaré"],
          villaggio: ["Óbidos","Monsanto","Marvão","Monsaraz","Piódão","Sortelha","Belmonte","Almeida","Lindoso","Sistelo","Azenhas do Mar"],
          fiume: ["Tejo","Douro","Guadiana","Mondego","Sado","Vouga","Minho","Cávado","Zêzere","Lima","Tâmega","Sorraia","Alva"],
          lago: ["Lagoa das Sete Cidades","Lagoa do Fogo","Lagoa das Furnas","Barragem do Alqueva","Lagoa de Óbidos","Pateira de Fermentelos","Lagoa Comprida"],
          montagna: ["Montanha do Pico","Serra da Estrela","Pico Ruivo","Pico das Torres","Serra do Gerês","Serra do Marão","Serra de Sintra","Serra de Monchique"],
          foresta: ["Mata Nacional do Buçaco","Floresta Laurissilva","Mata da Albergaria","Pinhal de Leiria","Tapada de Mafra","Parque de Monsanto","Mata de Sintra"],
          regione: ["Alentejo","Algarve","Minho","Douro","Trás-os-Montes","Beira","Ribatejo","Estremadura","Açores","Madeira","Barroso","Dão"],
          isola: ["Madeira","Porto Santo","São Miguel","Terceira","Faial","Pico","São Jorge","Graciosa","Flores","Corvo","Santa Maria","Berlenga"]
        }
      },
      zh: {
        label: "Cinese",
        male: ["Wei","Jie","Hao","Yi","Yu","Lei","Ming","Jun","Chao","Tao","Qiang","Peng","Gang","Bo","Hui","Kai","Feng","Long","Xiang","Jian","Bin","Dong","Cheng","Zhi","Wen","Guo","Rui","Lin","Tian","Zhen","Shuo","Kun","Haoran","Zihan","Yuxuan","Muchen","Bowen","Zixuan","An","Bao","Biao","Bing","Chang","Chun","Cong","Da","De","Dian","Ding","En","Fa","Fan","Fei","Fu","Gen","Guang","Hai","Han","He","Heng","Hong","Hu","Hua","Jia","Jiang","Jin","Jing","Kang","Ke","Kuan","Liang","Min","Mu","Nan","Ning","Ping","Qi","Qian","Qing","Qiu","Quan","Ren","Rong","Shan","Sheng","Shi","Shou","Shu","Shuai","Shun","Song","Tai","Teng"],
        female: ["Fang","Na","Min","Jing","Li","Yan","Mei","Xia","Ling","Lan","Hua","Ying","Xue","Qing","Yun","Rong","Hong","Jie","Ping","Juan","Shu","Ting","Wen","Zhi","Xin","Yu","Lian","Qian","Sisi","Miao","Yuxi","Zixuan","Xinyi","Ruoxi","Yutong","Shihan","Jiayi","Kexin","Ai","An","Bao","Bei","Bi","Bing","Cai","Chan","Chao","Chen","Chun","Cui","Dan","Ding","Dong","Fei","Fen","Feng","Fu","Ge","Gui","Hai","Han","He","Heng","Huai","Huan","Hui","Jia","Jiao","Jin","Ju","Jun","Ke","Lai","Lei","Lili","Lin","Lu","Man","Meng","Mian","Mo","Mu","Nan","Ni","Ning","Nuan","Pei","Pin","Qi"],
        surnames: ["Wang","Li","Zhang","Liu","Chen","Yang","Huang","Zhao","Wu","Zhou","Xu","Sun","Ma","Zhu","Hu","Guo","He","Gao","Lin","Luo","Zheng","Liang","Xie","Song","Tang","Han","Feng","Deng","Cao","Peng","Zeng","Xiao","Tian","Dong","Yuan","Pan","Yu","Jiang","Cai","Jia","Ouyang","Sima","Situ","Shangguan","Zhuge","Huangfu","Murong","Linghu","Gongsun","Xiahou","Duanmu","Wenren"],
        geo: {
          citta: ["Beijing","Shanghai","Guangzhou","Shenzhen","Chengdu","Hangzhou","Wuhan","Xian","Chongqing","Nanjing","Tianjin","Suzhou","Harbin","Kunming"],
          cittadina: ["Guilin","Lijiang","Dali","Pingyao","Leshan","Dunhuang","Yangshuo","Qufu","Fenghuang","Wuzhen","Zhouzhuang","Shaoxing"],
          villaggio: ["Hongcun","Xidi","Wuyuan","Basha","Zhaoxing","Langde","Xijiang","Shaxi","Heshun","Zhenyuan"],
          fiume: ["Yangtze","Huanghe","Zhujiang","Mekong","Heilong","Huaihe","Haihe","Songhua","Liaohe","Minjiang","Qiantang","Xiangjiang"],
          lago: ["Poyang","Dongting","Taihu","Hongze","Chaohu","Qinghai","Namtso","Erhai","Dianchi","Tianchi","Xihu","Kanas"],
          montagna: ["Huangshan","Taishan","Huashan","Hengshan","Emeishan","Wudangshan","Lushan","Yulong","Siguniang","Chomolungma","Kailash","Tianshan"],
          foresta: ["Shunan","Jiuzhaigou","Zhangjiajie","Xishuangbanna","Shennongjia","Changbai","Kanas","Daxing'anling","Wuyi"],
          regione: ["Sichuan","Yunnan","Shaanxi","Zhejiang","Jiangsu","Guangdong","Shandong","Henan","Hunan","Fujian","Gansu","Qinghai"],
          isola: ["Hainan","Taiwan","Zhoushan","Chongming","Gulangyu","Weizhou","Nan'ao","Pingtan","Dongshan","Meizhou","Lamma","Lantau"]
        }
      },
      ja: {
        label: "Giapponese",
        male: ["Haruto","Riku","Minato","Ren","Sota","Yuto","Itsuki","Aoi","Hinata","Kaito","Asahi","Yuma","Yamato","Takumi","Daiki","Kenta","Shota","Ryota","Taro","Kenji","Takeshi","Hiroshi","Kazuki","Shinji","Akira","Masaru","Satoshi","Makoto","Kohei","Ryo","Sora","Yuki","Koji","Noboru","Tetsuya","Naoki","Hideki","Daisuke","Aki","Akihiro","Akihito","Arata","Atsushi","Ayumu","Chiaki","Daichi","Eiji","Eita","Fumiya","Futa","Genki","Goro","Hachiro","Haru","Haruki","Hayato","Hideaki","Hideo","Hiro","Hiroaki","Hiroki","Hiromasa","Hironori","Hiroto","Hiroyuki","Hisashi","Hitoshi","Ichiro","Ikki","Isamu","Isao","Jiro","Jun","Junichi","Junpei","Kaoru","Katashi","Katsu","Katsuhiko","Katsumi","Katsuo","Kazuo","Kei","Keiji","Keisuke","Keita","Ken","Kenichi","Kenjiro","Kenshin","Kensuke","Kento","Kiyoshi","Koichi","Kojiro","Koki","Kota"],
        female: ["Himari","Rin","Yui","Hina","Sakura","Mio","Aoi","Yua","Koharu","Mei","Akari","Riko","Tsumugi","Yuna","Hana","Saki","Haruka","Ayaka","Nanami","Misaki","Kana","Mai","Rina","Miku","Yuka","Natsumi","Kaori","Keiko","Yoko","Emi","Aiko","Chika","Fumiko","Noriko","Reina","Shiori","Asuka","Mina","Ai","Airi","Akane","Aki","Akiko","Ami","Arisa","Asami","Ayako","Ayame","Ayane","Ayano","Ayumi","Azusa","Chie","Chieko","Chiharu","Chihiro","Chinatsu","Chisato","Chise","Eiko","Eri","Erika","Eriko","Fuji","Fuki","Fumi","Fumie","Fuyuka","Fuyumi","Hanae","Hanako","Harue","Harumi","Haruna","Haruyo","Hatsumi","Hayami","Hikari","Hikaru","Hiroe","Hiroko","Hiromi","Hisae","Hisako","Hitomi","Honoka","Hoshi","Hotaru","Ichika","Ikue","Ikumi","Izumi","Junko","Kae","Kaede","Kaho","Kairi"],
        surnames: ["Sato","Suzuki","Takahashi","Tanaka","Watanabe","Ito","Yamamoto","Nakamura","Kobayashi","Kato","Yoshida","Yamada","Sasaki","Yamaguchi","Saito","Matsumoto","Inoue","Kimura","Hayashi","Shimizu","Yamazaki","Mori","Abe","Ikeda","Hashimoto","Yamashita","Ishikawa","Nakajima","Maeda","Fujita","Ogawa","Goto","Okada","Hasegawa","Murakami","Kondo","Ishii","Sakamoto","Endo","Aoki","Yoshikawa","Fukuda","Miura","Fujiwara","Okamoto","Matsuda","Nakagawa","Nakano","Harada","Ota","Kojima","Takeuchi","Kaneko","Uchida","Matsui"],
        geo: {
          citta: ["Tokyo","Osaka","Kyoto","Yokohama","Nagoya","Sapporo","Kobe","Fukuoka","Kawasaki","Hiroshima","Sendai","Chiba","Nara","Kanazawa"],
          cittadina: ["Takayama","Kamakura","Hakone","Nikko","Kurashiki","Matsumoto","Beppu","Ise","Karatsu","Onomichi","Otaru","Kusatsu"],
          villaggio: ["Shirakawa","Magome","Tsumago","Gokayama","Ainokura","Ine","Narai","Yufuin","Aso","Kurokawa","Taketomi","Biei"],
          fiume: ["Shinano","Tone","Ishikari","Teshio","Kitakami","Abukuma","Mogami","Kiso","Yodo","Shimanto","Sumida","Kamo"],
          lago: ["Biwa","Kasumigaura","Saroma","Inawashiro","Nakaumi","Kussharo","Shikotsu","Toya","Hamana","Towada","Kawaguchi","Ashi"],
          montagna: ["Fuji","Kitadake","Okuhotaka","Ainodake","Yarigatake","Ontake","Hakusan","Tateyama","Norikura","Asama","Aso","Daisetsu"],
          foresta: ["Aokigahara","Yakushima","Shirakami","Arashiyama","Tadasu","Akasawa","Kikuchi","Oirase","Togakushi"],
          regione: ["Kanto","Kansai","Tohoku","Chubu","Kyushu","Shikoku","Chugoku","Hokkaido","Okinawa","Kinki","Shinshu","Kaga"],
          isola: ["Honshu","Hokkaido","Kyushu","Shikoku","Okinawa","Sado","Awaji","Yakushima","Miyako","Ishigaki","Tsushima","Oshima"]
        }
      },
      ar: {
        label: "Arabo",
        male: ["Muhammad","Ahmad","Ali","Omar","Yusuf","Ibrahim","Hassan","Hussein","Khalid","Tariq","Zaid","Karim","Samir","Nabil","Rami","Fadi","Salim","Amir","Bilal","Jamal","Malik","Nasir","Rashid","Saeed","Waleed","Yasser","Adel","Bassam","Farid","Hamza","Idris","Jamil","Kamil","Majid","Mazen","Munir","Nadir","Qasim","Sami","Ziyad","Abbas","Abdullah","Adham","Adnan","Aiman","Akram","Alaa","Amin","Ammar","Anas","Anwar","Arafat","Arif","Asad","Ashraf","Asim","Ayman","Aziz","Badr","Bahaa","Bakr","Basel","Bashir","Burhan","Dawud","Diya","Ehab","Elias","Emad","Essam","Fahd","Faisal","Farouk","Fathi","Fawzi","Fouad","Gamal","Ghassan","Habib","Hadi","Hafiz","Haidar","Hakim","Halim","Hamid","Hani","Harith","Hashem","Hatim","Haytham","Hazem","Hisham","Hossam","Imad","Ismail","Iyad","Jalal","Jibril","Jihad"],
        female: ["Fatima","Aisha","Maryam","Zainab","Layla","Noor","Salma","Amina","Yasmin","Huda","Rania","Samira","Nadia","Dina","Farah","Hana","Jamilah","Karima","Lina","Maha","Malika","Nawal","Rima","Samar","Sana","Soraya","Wafa","Yara","Zahra","Amal","Asma","Dalal","Ghada","Iman","Lamia","Lubna","Mona","Rasha","Sahar","Suhad","Abeer","Adila","Afaf","Ahlam","Alia","Amani","Anisa","Arwa","Asiya","Atiya","Aziza","Badia","Bahia","Banan","Basma","Bayan","Bushra","Dalia","Dana","Dima","Doaa","Dunia","Eman","Fadia","Fadwa","Faiza","Faten","Fatin","Fawzia","Feryal","Ghadir","Ghayda","Habiba","Hadil","Hafsa","Haifa","Hajar","Hala","Halima","Hamida","Hanan","Hanin","Hasna","Hawa","Haya","Hayat","Heba","Hessa","Hiba","Hind","Hoor","Houda","Ibtisam","Ibtihal","Ihsan","Ilham","Inaam","Inas","Intisar","Israa"],
        surnames: ["Hassan","Ali","Ibrahim","Mansour","Haddad","Khoury","Nassar","Saleh","Khalil","Farah","Darwish","Qasim","Awad","Hamad","Saeed","Taha","Zaidan","Bakr","Masri","Najjar","Othman","Rahim","Shakir","Tamimi","Yassin","Zahrani","Ghamdi","Harbi","Qureshi","Abbas","Badawi","Fadel","Ghani","Jaber","Kamel","Mourad","Nasser","Sabbagh","Salem","Sharif","Khatib","Suleiman","Hussein","Mustafa","Jalal","Rashad","Hamdan","Barakat","Makhoul","Haddadi","Fakhoury","Khalaf","Musa","Sabbah"],
        geo: {
          citta: ["Cairo","Baghdad","Riyadh","Jeddah","Amman","Damascus","Beirut","Dubai","Casablanca","Marrakech","Tunis","Algiers","Muscat","Doha"],
          cittadina: ["Fes","Meknes","Luxor","Aswan","Petra","Jerash","Byblos","Sidon","Salalah","Nizwa","Chefchaouen","Essaouira"],
          villaggio: ["Siwa","Bsharri","Dana","Merzouga","Misfat","Al-Ula","Diriyah","Matmata","Ghadames","Shibam","Taznakht"],
          fiume: ["Nil","Dijla","Furat","Urdun","Orontes","Litani","Barada","Sebou","Moulouya","Draa","Shatt al-Arab","Awaj"],
          lago: ["Nasser","Qarun","Timsah","Assad","Qattinah","Habbanya","Tharthar","Razzaza","Ichkeul","Bizerte","Qaraoun"],
          montagna: ["Toubkal","Sinai","Qurnat as-Sawda","Jabal Shams","Jabal al-Akhdar","Hajar","Asir","Aures","Jabal Katrina","Tabor"],
          foresta: ["Ajloun","Dibeen","Arz al-Rab","Akfadou","Chrea","Kroumirie","Barouk","Ehden","Tannourine"],
          regione: ["Hijaz","Najd","Sham","Maghreb","Nubia","Sinai","Hadramaut","Dhofar","Atlas","Rif","Bekaa","Sahel"],
          isola: ["Socotra","Bahrain","Djerba","Failaka","Masirah","Farasan","Tiran","Mahmya","Kerkennah","Saadiyat"]
        }
      },
      tr: {
        label: "Turco",
        male: ["Mehmet","Mustafa","Ahmet","Ali","Hüseyin","Hasan","İbrahim","İsmail","Osman","Yusuf","Murat","Ömer","Emre","Can","Burak","Kerem","Deniz","Kaan","Arda","Efe","Yiğit","Mert","Selim","Tarık","Baran","Cem","Doruk","Eren","Furkan","Gökhan","Hakan","İlker","Kemal","Levent","Oğuz","Sinan","Turan","Umut","Volkan","Zafer","Abdullah","Adem","Adnan","Alper","Alparslan","Altay","Anıl","Arif","Aslan","Atakan","Atilla","Ayhan","Aykut","Baha","Bahadır","Batuhan","Bayram","Bekir","Berat","Berk","Berkay","Bilal","Bora","Buğra","Bülent","Cahit","Caner","Celal","Cemal","Cemil","Cengiz","Cihan","Coşkun","Çağlar","Çağrı","Davut","Demir","Doğan","Dursun","Ege","Ekrem","Emin","Emrah","Ender","Enes","Engin","Eray","Ercan","Erdal","Erdem","Erhan","Erol","Ersin","Ertan","Ertuğrul","Eşref","Evren","Fahri","Faruk","Fatih"],
        female: ["Fatma","Ayşe","Emine","Hatice","Zeynep","Elif","Meryem","Şerife","Zehra","Sultan","Defne","Ece","Derya","Selin","Melis","Deniz","İrem","Buse","Cansu","Damla","Ebru","Esra","Gül","Hande","Leyla","Melek","Naz","Özge","Pelin","Seda","Tuğba","Yağmur","Aslı","Bahar","Ceren","Dilan","Funda","Gamze","Hazal","Nehir","Açelya","Ada","Adalet","Afra","Ahu","Aleyna","Almila","Alya","Arzu","Asena","Asiye","Aslıhan","Ayla","Aylin","Aynur","Aysel","Aysun","Ayten","Azra","Banu","Başak","Begüm","Belgin","Bengü","Berna","Berra","Betül","Beyza","Bilge","Birgül","Burcu","Büşra","Canan","Cemre","Ceyda","Ceylan","Çağla","Çiğdem","Demet","Didem","Dilara","Dilek","Duygu","Ecrin","Eda","Ela","Elçin","Elmas","Emel","Esin","Eylül","Fadime","Feride","Feyza","Filiz","Fulya","Gaye","Gizem","Goncagül"],
        surnames: ["Yılmaz","Kaya","Demir","Çelik","Şahin","Yıldız","Yıldırım","Öztürk","Aydın","Özdemir","Arslan","Doğan","Kılıç","Aslan","Çetin","Kara","Koç","Kurt","Özkan","Şimşek","Polat","Özcan","Korkmaz","Çakır","Erdoğan","Yavuz","Can","Acar","Şen","Aktaş","Güler","Yalçın","Güneş","Bozkurt","Bulut","Keskin","Ünal","Turan","Gül","Özer","Ateş","Taş","Yüksel","Kurtuluş","Kaplan","Avcı","Eren","Çalışkan","Özsoy","Karaca"],
        geo: {
          citta: ["Istanbul","Ankara","Izmir","Bursa","Antalya","Adana","Konya","Gaziantep","Mersin","Kayseri","Eskişehir","Trabzon","Samsun","Bodrum"],
          cittadina: ["Safranbolu","Amasya","Göreme","Ürgüp","Kaş","Fethiye","Alanya","Marmaris","Çeşme","Alaçatı","Kuşadası","Selçuk"],
          villaggio: ["Şirince","Cumalıkızık","Birgi","Kaleköy","Akyaka","Faralya","Olympos","Avanos","Uçhisar","Assos","Halfeti"],
          fiume: ["Kızılırmak","Fırat","Dicle","Sakarya","Yeşilırmak","Seyhan","Ceyhan","Menderes","Gediz","Aras","Meriç","Manavgat"],
          lago: ["Van","Tuz","Beyşehir","Eğirdir","İznik","Sapanca","Abant","Salda","Bafa","Manyas","Uluabat"],
          montagna: ["Ağrı","Erciyes","Kaçkar","Uludağ","Süphan","Nemrut","Hasan Dağı","Ilgaz","Palandöken","Toros","Cilo","Bozdağ"],
          foresta: ["Belgrad","Küre","Kazdağı","Yedigöller","İğneada","Karagöl","Yenice","Hacıosman","Marmaris"],
          regione: ["Anadolu","Kapadokya","Trakya","Ege","Karadeniz","Akdeniz","Marmara","Likya","Karya","Frigya","İonya","Pamfilya"],
          isola: ["Bozcaada","Gökçeada","Büyükada","Heybeliada","Burgazada","Kınalıada","Avşa","Cunda","Kekova","Sedir","Akdamar","Marmara"]
        }
      },
      sw: {
        label: "Swahili",
        male: ["Juma","Bakari","Hassan","Omari","Rashidi","Salim","Hamisi","Saidi","Baraka","Amani","Faraji","Idrisa","Jabari","Khamisi","Mosi","Nuru","Pili","Sefu","Tuma","Zuberi","Abdi","Chidi","Fumo","Haji","Imani","Jafari","Kito","Mbwana","Nassor","Rajabu","Sadiki","Shabani","Tafari","Waziri","Yusuf","Zahir","Abdalla","Abubakar","Adamu","Adili","Ahmad","Akili","Ali","Almas","Amri","Anas","Asani","Athumani","Azizi","Badi","Bashiri","Bora","Chaka","Chiumbo","Dadi","Darweshi","Daudi","Emanueli","Fahari","Faki","Faridi","Fadhili","Gharib","Hafidhi","Hakimu","Halidi","Hamadi","Hamza","Haruni","Hasani","Hashimu","Hatibu","Hemedi","Hilali","Huseni","Ibrahimu","Iddi","Isaka","Ismaili","Issa","Jabali","Jaha","Jamali","Jamil","Jawabu","Jibrael","Johari","Jumaa","Kabili"],
        female: ["Amina","Zainabu","Halima","Fatuma","Neema","Rehema","Subira","Upendo","Zawadi","Furaha","Asha","Bahati","Dalia","Eshe","Hasina","Imani","Jamila","Khadija","Layla","Mariamu","Nadia","Pendo","Raha","Salma","Tatu","Waridi","Zuri","Alia","Bora","Chiku","Farida","Hawa","Kito","Lulu","Mwajuma","Nuru","Saada","Yasmini","Aaliyah","Adila","Afiya","Aisha","Akila","Almas","Amani","Amira","Anisa","Arifa","Asali","Asma","Atika","Aziza","Badria","Basma","Binta","Bishara","Chausiku","Chipo","Dafina","Dalila","Dara","Desta","Doto","Esha","Fadhila","Fahari","Faraja","Fariha","Fathia","Fatima","Fauzia","Fikira","Habiba","Hadiya","Hafsa","Hajara","Haki","Halia","Hamida","Hana","Hanifa","Hania","Hasana","Hedia","Hidaya","Hilda","Husna","Iffat","Inaya","Intisar","Irada","Isra"],
        surnames: ["Mwangi","Juma","Hassan","Bakari","Salim","Ochieng","Kamau","Njoroge","Kariuki","Otieno","Mussa","Hamisi","Saidi","Moshi","Mkapa","Nyerere","Kikwete","Mbowe","Sokoine","Macha","Kapinga","Mrema","Shao","Kimaro","Massawe","Mushi","Lyimo","Swai","Tarimo","Urassa","Mwakalinga","Kibwana","Mtui","Nditi","Kassimu","Rashidi","Mchome","Suleimani","Mwakalebela","Mhando","Mgonja","Mlay","Mwakipesile","Mfinanga","Mwakibete","Mwamoto","Mwakisoma","Mshana","Mwakalukwa","Mwakalobo"],
        geo: {
          citta: ["Dar es Salaam","Zanzibar","Mombasa","Nairobi","Arusha","Dodoma","Mwanza","Tanga","Mbeya","Kisumu","Morogoro","Malindi"],
          cittadina: ["Lamu","Bagamoyo","Kilwa","Moshi","Lushoto","Iringa","Tabora","Kigoma","Musoma","Diani","Watamu","Nanyuki"],
          villaggio: ["Nungwi","Kendwa","Paje","Jambiani","Matemwe","Karatu","Mto wa Mbu","Engaruka","Marangu","Amani","Pangani","Siyu"],
          fiume: ["Rufiji","Pangani","Ruvuma","Tana","Athi","Sabaki","Mara","Wami","Ruaha","Malagarasi","Kagera","Sigi"],
          lago: ["Victoria","Tanganyika","Nyasa","Natron","Manyara","Eyasi","Turkana","Naivasha","Nakuru","Baringo","Rukwa","Jipe"],
          montagna: ["Kilimanjaro","Meru","Kenya","Elgon","Hanang","Rungwe","Usambara","Uluguru","Oldoinyo Lengai","Loolmalasin","Udzungwa","Pare"],
          foresta: ["Jozani","Amani","Kakamega","Arabuko","Mau","Magamba","Ngorongoro","Udzungwa","Pugu","Zaraninge"],
          regione: ["Serengeti","Pwani","Kilimanjaro","Kigoma","Tanga","Manyara","Ruvuma","Lindi","Mtwara","Shinyanga","Rukwa"],
          isola: ["Unguja","Pemba","Mafia","Lamu","Pate","Manda","Changuu","Mnemba","Ukerewe","Rubondo","Wasini","Funzi"]
        }
      },
      he: {
        label: "Ebraico",
        male: ["David","Noam","Ori","Ariel","Daniel","Eitan","Itai","Yosef","Yonatan","Uri","Lavi","Omer","Amit","Ido","Guy","Matan","Roi","Shai","Tal","Yair","Avi","Ben","Dor","Eli","Gad","Haim","Ilan","Lior","Nadav","Oren","Ron","Sagi","Tomer","Yuval","Ziv","Alon","Barak","Eyal","Gil","Yaron","Abba","Adam","Adir","Adar","Aharon","Akiva","Amir","Amnon","Amos","Arad","Arie","Asaf","Asher","Avishai","Avner","Avraham","Avshalom","Bar","Baruch","Beeri","Binyamin","Boaz","Carmi","Chaim","Dan","Dolev","Doron","Dvir","Eden","Ehud","Elad","Elazar","Eliav","Eliezer","Eliyahu","Eliran","Elisha","Elkana","Imanuel","Erez","Eran","Eshkol","Evyatar","Ezra","Gadi","Gal","Gavriel","Gideon","Gilad","Golan","Gur","Hadar","Harel","Idan","Iftach","Ilai","Imri","Inbar","Ishai","Itamar"],
        female: ["Tamar","Avigail","Maya","Noa","Sarah","Yael","Shira","Roni","Michal","Liora","Adele","Alma","Dafna","Eden","Gali","Hila","Ilana","Lia","Noga","Orli","Rinat","Shir","Talia","Yarden","Zohar","Ayelet","Batya","Dina","Ester","Hadar","Keren","Miri","Naomi","Ofra","Paz","Rivka","Sivan","Vered","Yaffa","Ziva","Abigail","Ada","Adi","Adina","Agam","Ahava","Ahuva","Aliza","Alona","Amira","Anat","Ariel","Ariela","Atara","Avital","Aviva","Ayala","Bar","Batsheva","Bina","Bracha","Carmel","Carmela","Chana","Chava","Chaya","Dalia","Dana","Daniela","Devorah","Dikla","Dorin","Dorit","Efrat","Einat","Einav","Eliana","Eliora","Elisheva","Erella","Esti","Etti","Galit","Gavriela","Geula","Gila","Gitit","Hadas","Hadassah","Hagar","Hagit","Hanna","Hava","Haya","Hedva","Hodaya","Irit","Israela"],
        surnames: ["Cohen","Levi","Mizrahi","Peretz","Biton","Dahan","Avraham","Friedman","Malka","Azulay","Katz","Yosef","David","Amar","Ohayon","Haddad","Gabbay","Ben-David","Levin","Shapiro","Goldberg","Rosenberg","Klein","Schwartz","Stern","Weiss","Sharon","Barak","Golan","Tal","Eyal","Sasson","Ben-Ari","Mizrachi","Kadosh","Nahum","Regev","Alon","Dayan","Zohar","Ben-Ami","Ben-Yosef","Ben-Shimon","Efrati","Gur","Harel","Koren","Lavi","Moyal","Noy","Raz","Rosen","Shalev","Weinberg"],
        geo: {
          citta: ["Yerushalayim","Tel Aviv","Haifa","Beer Sheva","Eilat","Netanya","Ashdod","Holon","Ramat Gan","Tiberias","Safed","Acre"],
          cittadina: ["Nazareth","Modiin","Herzliya","Raanana","Rehovot","Carmiel","Nahariya","Arad","Mitzpe Ramon","Zichron","Rosh Pina","Metula"],
          villaggio: ["Ein Hod","Neve Shalom","Amirim","Kfar Tavor","Ein Gedi","Sde Boker","Yotvata","Degania","Hanita","Manara","Gonen","Dafna"],
          fiume: ["Yarden","Yarkon","Kishon","Ayilon","Tanninim","Alexander","Besor","Sorek","Lachish","Dan","Banias","Hasbani"],
          lago: ["Kinneret","Hula","Yam HaMelach","Agmon","Zohar","Monfort","Meshushim","Ram"],
          montagna: ["Hermon","Carmel","Tabor","Meron","Gilboa","Masada","Arbel","Sdom","Zin","Sinai","Moriah"],
          foresta: ["Carmel","Biria","Ben Shemen","Yatir","Hulda","Eshtaol","Segev","Lavi","Tzora"],
          regione: ["Galil","Negev","Yehuda","Shomron","Sharon","Arava","Golan","Carmel","Gush Dan","Shfela","Hula"],
          isola: ["Mifratz Haifa","Mifratz Eilat","Mifratz Atlit","Mifratz Dor","Iyei Dor","Iyei Rosh HaNikra","Iyei Akhziv"]
        }
      },
      ko: {
        label: "Coreano",
        male: ["Minjun","Seojun","Doyun","Yejun","Siwoo","Hajun","Juwan","Jiho","Jihun","Junseo","Geonwoo","Hyunwoo","Dohyung","Seunghyun","Minho","Jisoo","Taehyung","Jungkook","Seokjin","Yoongi","Namjoon","Hoseok","Jimin","Sungmin","Jaehyun","Donghae","Kyuhyun","Changmin","Jiwon","Sumin","Youngmin","Sangwoo","Taewoo","Jinwoo","Seungmin","Kyungsoo","Beomgyu","Yeonjun","Byungwoo","Byungho","Chansung","Chanwoo","Chulsoo","Daehyun","Daejung","Daewoo","Dohyun","Donggun","Donghyun","Dongmin","Dongsoo","Dongwook","Eunwoo","Geon","Geonho","Gwangho","Gwangsoo","Haesung","Haneul","Hanbin","Hanjun","Heejun","Heesung","Hyojin","Hyuk","Hyungjun","Hyunbin","Hyunjin","Hyunseok","Hyunsoo","Insoo","Insung","Jaebum","Jaeho","Jaehoon","Jaejin","Jaemin","Jaeseok","Jaesung","Jaewoo","Jangwoo","Jehoon","Jihwan","Jihyun","Jin","Jinho","Jinhwan","Jinhyuk","Jinseok","Jinsung","Jisung","Jonghyun","Jongin","Jongmin","Jongseok","Jongsoo","Jongwook","Joohyuk"],
        female: ["Seoyeon","Seoyun","Jiwoo","Seohyun","Minseo","Haeun","Jiyoo","Soeun","Jimin","Yejin","Subin","Yuna","Sujin","Jieun","Eunbi","Hyejin","Soyeon","Chaeyoung","Nayeon","Dahyun","Jihyo","Mina","Minji","Hanni","Haerin","Hyein","Yujin","Wonyoung","Gaeul","Leeseo","Aera","Aerin","Areum","Bomi","Bora","Boreum","Chaeeun","Chaerin","Chaewon","Chaeun","Dabin","Daeun","Dain","Dami","Dasom","Dayeon","Dayoung","Eun","Eunha","Eunhee","Eunhye","Eunji","Eunjin","Eunju","Eunmi","Eunseo","Eunsook","Eunyoung","Gaeun","Gahui","Gyeongmi","Gyeonghee","Haejin","Haewon","Haeyoung","Hana","Haneul","Hani","Hayoung","Heejin","Heesoo","Heeyoung","Heewon","Hwayoung","Hye","Hyebin","Hyejeong","Hyekyung","Hyemi","Hyeonju","Hyerin","Hyeri","Hyesoo","Hyewon","Hyeyoung","Hyo","Hyojin","Hyori","Hyun","Hyuna"],
        surnames: ["Kim","Lee","Park","Choi","Jung","Kang","Cho","Yoon","Jang","Lim","Han","Oh","Seo","Shin","Kwon","Hwang","Ahn","Song","Jeon","Hong","Yoo","Ko","Moon","Yang","Son","Bae","Baek","Heo","No","Nam","Sim","Ha","Kwak","Sung","Cha","Joo","Woo","Koo","Min","Jin","Seol","Eom","Byeon","Gwak","Ma","Je","Wi","Pyo","Seok","Gil","Won","Do","Bang","Ryu","Seon"],
        geo: {
          citta: ["Seoul","Busan","Incheon","Daegu","Daejeon","Gwangju","Suwon","Ulsan","Changwon","Goyang","Jeju","Jeonju","Gyeongju","Chuncheon"],
          cittadina: ["Sokcho","Gangneung","Andong","Yeosu","Tongyeong","Suncheon","Boseong","Damyang","Buyeo","Gongju","Paju","Gapyeong"],
          villaggio: ["Hahoe","Yangdong","Naganeupseong","Seongeup","Bukchon","Oeam","Gamcheon","Bonghwa"],
          fiume: ["Han","Nakdong","Geum","Seomjin","Yeongsan","Bukhan","Namhan","Soyang","Taehwa","Cheonggye","Imjin","Mangyeong"],
          lago: ["Soyang","Chungju","Daecheong","Andong","Juam","Cheongpyeong","Gyeongpo","Cheonji","Sihwa","Uiam","Seokchon"],
          montagna: ["Hallasan","Jirisan","Seoraksan","Bukhansan","Odaesan","Songnisan","Taebaeksan","Deogyusan","Sobaeksan","Naejangsan","Namsan","Biseulsan"],
          foresta: ["Bijarim","Hwadam","Damyang","Saryeoni","Odaesan","Gwangneung"],
          regione: ["Gyeonggi","Gangwon","Chungcheong","Jeolla","Gyeongsang","Jeju","Honam","Yeongnam","Hoseo","Yeongdong","Gwanseo","Gwandong"],
          isola: ["Jeju","Udo","Ulleungdo","Dokdo","Geojedo","Namhaedo","Ganghwado","Jindo","Wando","Nami","Muui","Baengnyeong"]
        }
      },
      ru: {
        label: "Russo",
        male: ["Aleksandr","Aleksey","Andrey","Anton","Arkadiy","Arseniy","Artem","Artur","Bogdan","Boris","Vadim","Valentin","Valeriy","Vasiliy","Viktor","Vitaliy","Vladimir","Vladislav","Vyacheslav","Gennadiy","Georgiy","Gleb","Grigoriy","Daniil","Denis","Dmitriy","Yevgeniy","Yegor","Zakhar","Ivan","Ignat","Igor","Ilya","Kirill","Konstantin","Kuzma","Lev","Leonid","Makar","Maksim","Marat","Mark","Matvey","Mikhail","Nazar","Nikita","Nikolay","Oleg","Pavel","Petr","Platon","Prokhor","Roman","Rostislav","Ruslan","Savva","Svyatoslav","Semen","Sergey","Stanislav","Stepan","Taras","Timofey","Timur","Tikhon","Trofim","Fedor","Filipp","Foma","Yuri","Yakov","Yaroslav","Avdey","Akim","Anatoliy","Bronislav","Vsevolod","Gavriil","Gordey","Demyan","Dobrynya","Yelisey","Yermolay","Yefim","Yefrem","Innokentiy","Kliment","Kondrat","Korney","Lavrentiy","Lazar","Luka","Lukyan","Miron","Mitrofan","Modest","Nestor","Nikon","Rodion","Saveliy"],
        female: ["Aleksandra","Alena","Alina","Alisa","Alla","Anastasiya","Angelina","Anna","Antonina","Arina","Valentina","Valeriya","Varvara","Vasilisa","Vera","Veronika","Viktoriya","Galina","Darya","Diana","Yevgeniya","Yekaterina","Yelena","Yelizaveta","Zhanna","Zinaida","Zoya","Inga","Inna","Irina","Karina","Kira","Klavdiya","Kristina","Kseniya","Lada","Larisa","Lidiya","Liliya","Lyubov","Lyudmila","Margarita","Marina","Mariya","Milana","Miloslava","Nadezhda","Natalya","Nika","Nina","Nonna","Oksana","Olesya","Olga","Polina","Raisa","Regina","Rimma","Roza","Svetlana","Serafima","Snezhana","Sofia","Sofya","Taisiya","Tamara","Tatyana","Ulyana","Faina","Yulia","Yana","Yaroslava","Avdotya","Agafya","Aglaya","Alevtina","Anfisa","Bronislava","Vlada","Glafira","Darina","Yeseniya","Zarina","Zlata","Ilona","Kapitolina","Lukerya","Marta","Miroslava","Pelagiya","Praskovya","Rada","Ruslana","Svyatoslava","Slavyana","Stefanida","Fekla","Feodosiya","Emiliya"],
        surnames: ["Ivanov","Smirnov","Kuznetsov","Popov","Vasiliev","Petrov","Sokolov","Mikhailov","Novikov","Fedorov","Morozov","Volkov","Alekseev","Lebedev","Semenov","Egorov","Pavlov","Kozlov","Stepanov","Nikolaev","Orlov","Andreev","Makarov","Nikitin","Zakharov","Zaytsev","Solovyev","Borisov","Yakovlev","Grigoryev","Romanov","Vorobyov","Sergeev","Kuzmin","Frolov","Aleksandrov","Dmitriev","Korolev","Gusev","Kiselev","Abramov","Antonov","Baranov","Belov","Bogdanov","Belyaev","Gromov","Denisov","Karpov","Komarov","Kovalev","Medvedev","Ponomarev","Tarasov"],
        geo: {
          citta: ["Moskva","Sankt-Peterburg","Novosibirsk","Yekaterinburg","Kazan","Nizhny Novgorod","Samara","Omsk","Rostov","Ufa","Krasnoyarsk","Voronezh","Perm","Volgograd"],
          cittadina: ["Suzdal","Vladimir","Yaroslavl","Kostroma","Pskov","Veliky Novgorod","Vologda","Tver","Tula","Ryazan","Kaluga","Smolensk","Rostov Veliky","Uglich","Pereslavl","Serpukhov","Kolomna","Zvenigorod","Tikhvin"],
          villaggio: ["Kizhi","Palekh","Plyos","Myshkin","Izborsk","Vyatskoye","Konstantinovo","Mikhaylovskoye","Staraya Ladoga"],
          fiume: ["Volga","Ob","Yenisey","Lena","Amur","Don","Kama","Oka","Irtysh","Ural","Neva","Dvina","Pechora"],
          lago: ["Baikal","Ladoga","Onega","Peipus","Ilmen","Khanka","Taimyr","Beloye","Seliger","Teletskoye","Elton","Baskunchak"],
          montagna: ["Elbrus","Dykh-Tau","Koshtan-Tau","Kazbek","Belukha","Klyuchevskaya","Narodnaya","Yamantau","Munku-Sardyk","Fishta","Oshiten"],
          foresta: ["Taiga","Altay","Karelia","Sikhote-Alin","Meshchera","Bryansk","Ugra"],
          regione: ["Siberia","Ural","Karelia","Altay","Kamchatka","Yakutia","Kuban","Volga","Povolzhye","Pomorye","Tatarstan","Buryatia"],
          isola: ["Sakhalin","Solovki","Valaam","Olkhon","Kizhi","Wrangel","Kolguev","Vaigach","Kotlin","Iturup","Kunashir"]
        }
      },
      pl: {
        label: "Polacco",
        male: ["Adam","Adrian","Aleksander","Andrzej","Antoni","Arkadiusz","Artur","Bartosz","Bartłomiej","Błażej","Bogdan","Bogusław","Bolesław","Borys","Bronisław","Cezary","Czesław","Damian","Daniel","Dariusz","Dawid","Dominik","Edward","Emil","Eryk","Eugeniusz","Fabian","Filip","Franciszek","Fryderyk","Gabriel","Grzegorz","Gustaw","Henryk","Hubert","Ignacy","Igor","Ireneusz","Jacek","Jakub","Jan","Janusz","Jarosław","Jerzy","Józef","Julian","Juliusz","Kacper","Kajetan","Kamil","Karol","Kazimierz","Kornel","Krystian","Krzysztof","Lech","Leon","Leszek","Łukasz","Maciej","Maksymilian","Marcel","Marcin","Marek","Mariusz","Mateusz","Michał","Mieczyslaw","Mikołaj","Miłosz","Mirosław","Nikodem","Norbert","Olaf","Olgierd","Oliwier","Oskar","Patryk","Paweł","Piotr","Przemysław","Radosław","Rafał","Robert","Roman","Ryszard","Sebastian","Seweryn","Sławomir","Stanisław","Stefan","Szymon","Tadeusz","Tomasz","Wacław","Waldemar","Wiesław","Wiktor","Witold","Wojciech"],
        female: ["Ada","Adrianna","Agata","Agnieszka","Aleksandra","Alicja","Amelia","Anastazja","Aneta","Angelika","Aniela","Anna","Antonina","Barbara","Beata","Bianka","Blanka","Bogumiła","Bogusława","Bożena","Celina","Dagmara","Danuta","Daria","Dominika","Dorota","Edyta","Elena","Eliza","Elżbieta","Emilia","Ewa","Ewelina","Franciszka","Gabriela","Grażyna","Halina","Hanna","Helena","Honorata","Ida","Iga","Ilona","Irena","Iwona","Izabela","Jadwiga","Jagoda","Janina","Joanna","Jolanta","Jowita","Judyta","Julia","Justyna","Kaja","Kalina","Kamila","Karina","Karolina","Katarzyna","Kazimiera","Kinga","Klara","Klaudia","Kornelia","Krystyna","Laura","Lidia","Liliana","Łucja","Luiza","Magda","Magdalena","Maja","Malwina","Małgorzata","Marcelina","Maria","Marianna","Mariola","Marlena","Marta","Martyna","Marzena","Matylda","Melania","Michalina","Milena","Monika","Nadia","Natalia","Natasza","Nikola","Nina","Olga","Oliwia","Patrycja","Paulina","Zofia"],
        surnames: ["Nowak","Kowalski","Wiśniewski","Wójcik","Kowalczyk","Kamiński","Lewandowski","Zieliński","Szymański","Woźniak","Dąbrowski","Kozłowski","Jankowski","Mazur","Kwiatkowski","Wojciechowski","Krawczyk","Kaczmarek","Piotrowski","Grabowski","Zając","Pawłowski","Michalski","Król","Nowakowski","Wieczorek","Wróbel","Jabłoński","Adamczyk","Dudek","Nowicki","Olszewski","Jaworski","Malinowski","Pawlak","Górski","Witkowski","Walczak","Stępień","Sikora","Duda","Sikorski","Baran","Pietrzak","Tomaszewski","Rutkowski","Michalak","Zalewski","Wojnarowski","Czarnecki","Sadowski","Ostrowski","Turek","Kubiak","Szczepaniak"],
        geo: {
          citta: ["Warszawa","Kraków","Łódź","Wrocław","Poznań","Gdańsk","Szczecin","Bydgoszcz","Lublin","Białystok","Katowice","Gdynia","Toruń","Rzeszów"],
          cittadina: ["Zakopane","Sopot","Kazimierz","Zamość","Malbork","Sandomierz","Bielsko","Olsztyn","Kielce","Opole","Tarnów","Gniezno","Hel","Karpacz","Krynica","Szklarska Poręba"],
          villaggio: ["Zalipie","Chochołów","Biskupin","Tykocin","Lądek-Zdrój","Święta Lipka","Lanckorona","Bukowina","Kluki","Bóbrka","Chmielno"],
          fiume: ["Wisła","Odra","Warta","Bug","Narew","San","Noteć","Pilica","Wieprz","Bóbr","Nysa","Dunajec","Brda"],
          lago: ["Śniardwy","Mamry","Łebsko","Dąbie","Miedwie","Jeziorak","Niegocin","Gardno","Wigry","Morskie Oko","Solina","Hańcza"],
          montagna: ["Rysy","Mieguszowiecki","Świnica","Giewont","Kasprowy","Babia Góra","Śnieżka","Tarnica","Śnieżnik","Turbacz","Łysica"],
          foresta: ["Puszcza Białowieska","Puszcza Kampinoska","Bory Tucholskie","Puszcza Augustowska","Puszcza Notecka","Puszcza Piska","Puszcza Solska","Puszcza Knyszyńska","Puszcza Romincka"],
          regione: ["Mazowsze","Małopolska","Wielkopolska","Śląsk","Pomorze","Mazury","Podlasie","Podhale","Kujawy","Kaszuby","Warmia","Bieszczady"],
          isola: ["Wolin","Uznam","Karsibór","Wyspa Sobieszewska","Wielka Żuława","Bielawa","Zatoka Gdańska","Zatoka Pucka","Zatoka Pomorska"]
        }
      },
      no: {
        label: "Norvegese",
        male: ["Anders","Arne","Asbjørn","Ask","Axel","Balder","Birger","Bjørn","Bjarne","Brage","Dag","Einar","Eirik","Emil","Erik","Erlend","Erling","Eskil","Espen","Even","Eyvind","Finn","Frej","Frode","Geir","Gunnar","Gustav","Haakon","Haldor","Halfdan","Hallvard","Halvor","Hans","Harald","Henrik","Hjalmar","Holger","Ingemar","Ingvar","Ivar","Jan","Jarl","Jens","Jesper","Joakim","Johan","Jonas","Jørgen","Kaj","Kåre","Karl","Kasper","Ketil","Kjell","Knut","Kolbjorn","Kristian","Lars","Leif","Lukas","Magnus","Mads","Mikkel","Morten","Niels","Nikolai","Njord","Odin","Ola","Olaf","Olav","Ole","Oliver","Oskar","Otto","Per","Peder","Ragnar","Rasmus","Rikard","Roald","Rolf","Rune","Sigurd","Sigvald","Sindre","Skule","Snorre","Søren","Stein","Steinar","Sten","Stian","Sven","Tage","Thor","Thorbjørn","Tord","Torstein"],
        female: ["Aasta","Agnes","Alva","Anette","Anja","Anna","Anne","Astrid","Aud","Bente","Bergljot","Berit","Birgitte","Bodil","Borghild","Britta","Camilla","Dagmar","Dagny","Dorthe","Eivor","Elin","Eli","Eline","Elisabeth","Ellen","Elsa","Else","Emilie","Emma","Erica","Erika","Eva","Freja","Freya","Frida","Gerd","Grete","Gro","Gudrun","Gunn","Gunnhild","Guro","Hanna","Hanne","Hedda","Hege","Heidi","Helene","Helga","Hilde","Ida","Ina","Inga","Ingeborg","Inger","Ingrid","Ingvild","Jorunn","Julie","Karen","Kari","Karin","Katrine","Kirsten","Klara","Kristin","Lene","Linn","Liv","Maja","Malene","Margit","Mari","Maria","Marit","Marte","Mette","Mina","Mona","Nora","Oda","Olga","Ragna","Ragnhild","Randi","Runa","Sanne","Signe","Sigrid","Silje","Siri","Siv","Sofie","Solveig","Stine","Sunniva","Synnøve","Tone","Tove"],
        surnames: ["Hansen","Johansen","Olsen","Larsen","Andersen","Pedersen","Nilsen","Kristiansen","Jensen","Karlsen","Johnsen","Pettersen","Eriksen","Berg","Haugen","Hagen","Johannessen","Andreassen","Jacobsen","Dahl","Jørgensen","Halvorsen","Henriksen","Lund","Sørensen","Jakobsen","Moen","Gundersen","Iversen","Strand","Solberg","Svendsen","Eide","Knutsen","Martinsen","Paulsen","Bakken","Kristoffersen","Mathisen","Lie","Bakke","Berglund","Dahlberg","Eik","Foss","Gran","Haukeland","Hovland","Lunde","Moe","Myhre","Rønning","Solheim","Vik","Ødegård"],
        geo: {
          citta: ["Oslo","Bergen","Trondheim","Stavanger","Drammen","Kristiansand","Fredrikstad","Sandnes","Tromsø","Skien","Sarpsborg","Bodø"],
          cittadina: ["Ålesund","Lillehammer","Røros","Narvik","Molde","Halden","Hamar","Kongsberg","Harstad","Arendal","Alta","Steinkjer"],
          villaggio: ["Flåm","Geiranger","Reine","Henningsvær","Vik","Nusfjord","Undredal","Gudvangen","Balestrand","Lom","Ulvik","Solvorn"],
          fiume: ["Glomma","Lågen","Drammenselva","Otra","Tana","Namsen","Gaula","Driva","Rauma","Altaelva","Orkla","Begna"],
          lago: ["Mjøsa","Femunden","Røssvatnet","Randsfjorden","Tyrifjorden","Snåsavatnet","Bygdin","Gjende","Limingen","Hornindalsvatnet"],
          montagna: ["Galdhøpiggen","Glittertind","Snøhetta","Besseggen","Preikestolen","Trolltunga","Romsdalshorn","Stetind","Gaustatoppen","Hårteigen"],
          foresta: ["Nordmarka","Oslomarka","Finnskogen","Femundsmarka","Østmarka","Vestmarka","Trillemarka","Dividalen"],
          regione: ["Vestland","Telemark","Lofoten","Finnmark","Hardanger","Trøndelag","Rogaland","Nordland","Agder","Østfold","Valdres","Gudbrandsdalen"],
          isola: ["Senja","Hvaler","Vega","Hitra","Frøya","Karmøy","Stord","Andøya","Kvaløya","Sørøya","Magerøya","Jomfruland"]
        }
      },
      ga: {
        label: "Irlandese",
        male: ["Aidan","Ailill","Aindreas","Aonghus","Art","Brian","Cahal","Callum","Caoimhin","Cathal","Cian","Ciaran","Cillian","Colm","Colum","Conall","Conan","Conchobar","Cormac","Daire","Declan","Dermot","Diarmaid","Domhnall","Donagh","Donncha","Donal","Dylan","Eamon","Eamonn","Eoghan","Eoin","Feargal","Fergus","Fiachra","Fionn","Gearoid","Gavin","Kieran","Killian","Liam","Lochlan","Lorca","Lorcan","Malachy","Malcolm","Manus","Murchadh","Naomhan","Neil","Niall","Odhran","Oisin","Oran","Oscar","Padraig","Peadar","Rian","Ronan","Rory","Ruairi","Ruaridh","Seamus","Sean","Seosamh","Senan","Shay","Tadhg","Taran","Tiernan","Tomas","Torin","Ultan","Uinseann","Bram","Cael","Caolan","Cearbhall"],
        female: ["Aideen","Aila","Ailbhe","Ailis","Aine","Aisling","Aislinn","Alana","Aoibheann","Aoife","Bevin","Blathnaid","Bree","Brid","Bride","Bridget","Brianna","Brigid","Bronagh","Cait","Caitlin","Caitriona","Caoimhe","Cara","Catriona","Ciara","Clodagh","Cliona","Dearbhla","Deirdre","Derdriu","Doireann","Eavan","Eilis","Eimear","Eire","Eithne","Eilidh","Emer","Erin","Ethne","Fia","Fionnuala","Fiona","Grainne","Gormlaith","Laoise","Liadan","Maeve","Maire","Mairead","Mairin","Meara","Meabh","Muireann","Muirne","Muriel","Niamh","Nola","Nora","Nuala","Oona","Oonagh","Orla","Orlaith","Riona","Roisin","Rosaleen","Rowan","Saoirse","Sadhbh","Sheila","Shona","Siobhan","Sinead","Siofra","Sorcha","Tara","Teagan","Treasa","Una","Yseult","Aileen","Ailise","Alannah","Aodhnait","Bairbre","Bidelia","Caireann","Ceara","Dervla","Eadaoin"],
        surnames: ["Murphy","Kelly","Sullivan","Walsh","O'Brien","Byrne","Ryan","O'Connor","O'Neill","O'Reilly","Doyle","McCarthy","Gallagher","O'Doherty","Kennedy","Lynch","Murray","Quinn","Moore","McLoughlin","O'Carroll","Connolly","Daly","O'Connell","Dunne","Brennan","Burke","Collins","Clarke","Hughes","O'Farrell","Fitzgerald","Fitzpatrick","O'Sullivan","O'Leary","O'Donnell","MacCarthy","MacNamara","O'Keeffe","Flanagan","Doherty","McMahon","O'Rourke","Sheehan","Kavanagh","Foley"],
        geo: {
          citta: ["Baile Átha Cliath","Corcaigh","Luimneach","Gaillimh","Port Lairge","Cill Chainnigh"],
          cittadina: ["Cill Airne","Dingle","Clifden","Sligo","Donegal","Westport","Kinsale","Cobh","Tralee","Ennis","Athlone","Youghal"],
          villaggio: ["Adare","Doolin","Cong","Glendalough","Trim","Blarney","Dunquin","Roundstone","Lahinch","Cushendun","Inistioge","Ardmore","Leenane"],
          fiume: ["Shannon","Liffey","Lee","Boyne","Barrow","Suir","Nore","Corrib","Erne","Slaney","Moy","Blackwater","Bann","Foyle"],
          lago: ["Lough Neagh","Lough Corrib","Lough Derg","Lough Ree","Lough Erne","Lough Mask","Lough Gill","Lough Conn","Lough Allen","Lough Sheelin","Lough Melvin","Lough Leane"],
          montagna: ["Carrauntoohil","Croagh Patrick","Slieve Donard","Lugnaquilla","Mount Errigal","Galtymore","Slieve League","Mweelrea","Nephin","Slieve Gullion"],
          foresta: ["Killarney","Glenveagh","Wicklow","Coole","Tollymore","Derryclare","Glengarriff"],
          regione: ["Connacht","Munster","Leinster","Ulster","Connemara","Burren","Kerry","Meath","Donegal","Clare","Wexford"],
          isola: ["Aran","Achill","Valentia","Inis Mór","Rathlin","Clare","Inishbofin","Skellig Michael"]
        }
      },
      el: {
        label: "Greco Moderno",
        male: ["Adamantios","Alexandros","Alexios","Anastasios","Andreas","Angelos","Antonios","Apostolos","Argyris","Aristeidis","Aristotelis","Athanasios","Avraam","Charalampos","Charilaos","Christoforos","Christos","Chrysostomos","Damianos","Daniel","David","Dimitrios","Dionysios","Efstathios","Efthymios","Eleftherios","Elias","Emmanouil","Epaminondas","Evangelos","Fanourios","Filippos","Fotios","Georgios","Gerasimos","Grigorios","Iakovos","Ilias","Ioannis","Iordanis","Iosif","Iraklis","Isidoros","Konstantinos","Kosmas","Kyriakos","Labros","Lazaros","Leonidas","Loukas","Manolis","Marios","Markos","Matthaios","Michail","Miltiadis","Neoklis","Nikiforos","Nikolaos","Nikos","Orestis","Panagiotis","Pantelis","Paris","Pavlos","Periklis","Petros","Polychronis","Prodromos","Rafail","Sakis","Savvas","Sokratis","Sotirios","Spyridon","Stamatis","Stavros","Stefanos","Stelios","Stratos","Symeon","Takis","Tasos","Thanasis","Themistoklis","Theodoros","Theodosios","Theofanis","Theofilos","Thomas","Thymios","Timoleon","Triantafyllos","Vangelis","Vasileios","Vassilis","Vlasis","Xenofon","Yannis","Zacharias"],
        female: ["Adamantia","Aikaterini","Alexandra","Aliki","Amalia","Anastasia","Andriana","Androniki","Angeliki","Anna","Anthoula","Antigoni","Antonia","Aphroditi","Areti","Ariadni","Argyro","Artemis","Asia","Aspasia","Athanasia","Athina","Chara","Charikleia","Chloe","Christina","Chrysa","Chrysoula","Dafni","Danai","Despoina","Dimitra","Dionysia","Dorothea","Efrosyni","Eftychia","Eirini","Ekaterini","Eleftheria","Eleni","Elpida","Emanouela","Ermioni","Evangelia","Evdokia","Evgenia","Fani","Foteini","Georgia","Gianna","Glykeria","Iliana","Ioanna","Ioulia","Ifigeneia","Iris","Kalliopi","Katerina","Kiki","Kleoniki","Konstantina","Korina","Kyriaki","Lamprini","Leda","Lydia","Magdalini","Maria","Marina","Marika","Martha","Margarita","Melina","Myrto","Natalia","Nefeli","Niki","Nikoletta","Olga","Olympia","Ourania","Panagiota","Paraskevi","Pelagia","Penelope","Petroula","Polixeni","Rania","Rea","Sofia","Sotiria","Spyridoula","Stavroula","Stefania","Stella","Styliani","Tasia","Zoe"],
        surnames: ["Papadopoulos","Vlahos","Angelopoulos","Nikolaidis","Georgiou","Petridis","Athanasiou","Dimitriou","Papadakis","Ioannou","Konstantinidis","Christodoulou","Michailidis","Alexiou","Oikonomou","Vasiliou","Papageorgiou","Sideris","Makris","Karagiannis","Pappas","Manolis","Katsaros","Triantafyllou","Antoniou","Stavrou","Panagiotopoulos","Tsolakis","Raptis","Galanis","Daskalakis","Kouros","Sotiriou","Theodorou","Lazaridis","Mavridis","Zervos","Politis","Kollas","Pavlou","Poulos","Kouris","Stavridis","Mylonas","Katsoulis","Vrettos","Kostopoulos","Karalis","Kyriazis","Lykos","Sarantis","Theodorakis"],
        geo: {
          citta: ["Athina","Thessaloniki","Patra","Irakleio","Larisa","Volos","Ioannina","Chania","Kalamata","Kavala","Rodos","Alexandroupoli"],
          cittadina: ["Nafplio","Delphi","Kastoria","Rethymno","Agios Nikolaos","Monemvasia","Spetses","Hydra","Parga","Preveza","Xanthi","Drama"],
          villaggio: ["Oia","Fira","Metsovo","Arachova","Vitsa","Dimitsana","Kardamyli","Pyrgi","Lindos","Molyvos","Makrinitsa","Papingo"],
          fiume: ["Aliakmonas","Acheloos","Pineios","Evros","Nestos","Strymonas","Kalamas","Alfeios","Evrotas","Spercheios","Arachthos","Louros"],
          lago: ["Trichonida","Volvi","Vegoritida","Vistonida","Koroneia","Prespa","Kastoria","Ioannina","Plastira","Kerkini","Doirani","Zazari"],
          montagna: ["Olympos","Smolikas","Voras","Grammos","Giona","Tymfi","Parnassos","Psiloritis","Taygetos","Pindos","Mainalo","Helmos"],
          foresta: ["Dadia","Frakto","Foloi","Parnitha","Olympos","Rhodope","Pertouli","Valia Calda","Oeta","Mainalo"],
          regione: ["Attiki","Peloponnisos","Makedonia","Thraki","Ipeiros","Thessalia","Kriti","Eptanisa","Kyklades","Dodekanisa","Lakonia","Arkadia"],
          isola: ["Kriti","Evvoia","Lesvos","Rodos","Chios","Kefalonia","Kerkyra","Samos","Limnos","Zakynthos","Naxos","Santorini"]
        }
      },
      grc: {
        label: "Greco Antico",
        male: ["Achilleus","Adonis","Agamemnon","Aias","Aischylos","Alexandros","Alkibiades","Anaxagoras","Anaximandros","Antigonos","Antiochos","Apollonios","Archimedes","Areios","Aristarchos","Aristeides","Aristodemos","Aristophanes","Aristoteles","Bellerophon","Chrysippos","Daidalos","Damokles","Demetrios","Demokritos","Demosthenes","Diogenes","Diomedes","Dionysios","Drakon","Empedokles","Epaminondas","Epikouros","Eratosthenes","Eukleides","Euripides","Galenos","Hektor","Herakles","Herodotos","Hesiodos","Hipparchos","Hippokrates","Homeros","Iason","Ikaros","Isokrates","Kadmos","Kallimachos","Kassandros","Kleisthenes","Kleon","Kyros","Laertes","Leonidas","Leukippos","Lykourgos","Lysandros","Lysias","Menelaos","Miltiades","Minos","Nikias","Odysseus","Oidipous","Orestes","Orpheus","Parmenides","Patroklos","Pausanias","Peisistratos","Pelopidas","Perikles","Perseus","Pheidias","Philippos","Pindaros","Platon","Ploutarchos","Polybios","Praxiteles","Priamos","Prometheus","Protagoras","Ptolemaios","Pythagoras","Satyros","Seleukos","Sokrates","Solon","Sophokles","Strabon","Telemachos","Thales","Themistokles","Theokritos","Theseus","Xenophon"],
        female: ["Aithra","Agape","Aglaia","Aikaterine","Alexandra","Alkmene","Anastasia","Andromache","Antigone","Antiope","Aphrodite","Ariadne","Artemis","Artemisia","Aspasia","Atalanta","Athena","Briseis","Chryseis","Kirke","Klytaimnestra","Corinna","Danae","Daphne","Deianeira","Demeter","Despoina","Diotima","Doris","Echo","Eileithyia","Eirene","Elektra","Erato","Eudokia","Eudora","Euphrosyne","Europa","Eurydike","Euterpe","Galatea","Gorgo","Harmonia","Hebe","Hekate","Hekabe","Helena","Hera","Hermione","Hero","Hestia","Hippolyta","Hypatia","Ianthe","Io","Iokaste","Iole","Iphigeneia","Iris","Ismene","Kalliope","Kalypso","Kassandra","Kleio","Kleopatra","Klymene","Kore","Leda","Leto","Lyra","Medea","Megara","Melpomene","Mnemosyne","Myrtale","Nausikaa","Nemesis","Nike","Niobe","Nyx","Olympias","Ourania","Pandora","Penelope","Persephone","Phaidra","Phoebe","Polyhymnia","Psyche","Rhea","Sappho","Selene","Thalia"],
        surnames: ["Athenaios","Spartiates","Thebaios","Korinthios","Makedon","Syrakousios","Milesios","Ephesios","Samios","Kretaios","Rhodios","Argaios","Eretrios","Chalkideus","Mytilenaios","Korkyraios","Delphios","Eleusinios","Olympios","Messenios","Phokios","Boiotios","Thessalos","Epeirotes","Lakon","Arkas","Aitolos","Akarnan","Euboieus","Lesbios"],
        geo: {
          citta: ["Athenai","Sparte","Thebai","Korinthos","Argos","Megara","Syrakousai","Miletos","Ephesos","Halikarnassos","Pella","Pergamon"],
          cittadina: ["Delphoi","Olympia","Mykenai","Tiryns","Eleusis","Epidauros","Eretria","Chalkis","Sicyon","Mantineia","Tegea","Messene"],
          villaggio: ["Marathon","Plataiai","Thermopylai","Chaironeia","Leuktra","Aegina","Salamis","Peiraieus","Sounion","Nemea","Isthmia","Dodona"],
          fiume: ["Acheloos","Alpheios","Eurotas","Inachos","Kephisos","Ilissos","Peneios","Strymon","Hebros","Maiandros","Skamandros","Simois"],
          lago: ["Kopais","Stymphalia","Lerna","Boibeis","Trichonis","Bistonis","Tritonis","Mareotis","Moeris"],
          montagna: ["Olympos","Parnassos","Helikon","Kithairon","Pindos","Taygetos","Parnon","Ossa","Pelion","Ida","Dikte","Erymanthos"],
          foresta: ["Nemea","Erymanthos","Dodona","Tempe","Taygetos","Pelion","Kyllene","Parnassos","Kithairon"],
          regione: ["Attike","Lakonike","Messenia","Arkadia","Elis","Achaia","Argolis","Boiotia","Phokis","Thessalia","Ionia","Doris"],
          isola: ["Krete","Euboia","Lesbos","Chios","Samos","Rhodos","Delos","Naxos","Paros","Thera","Ithake","Korkyra"]
        }
      },
      hi: {
        label: "Hindi",
        male: ["Aarav","Abhay","Abhinav","Aditya","Advait","Agni","Ajay","Akash","Akhil","Aman","Amar","Amit","Amrit","Anand","Aniket","Anil","Anirudh","Ankit","Ankur","Ansh","Anuj","Arjun","Arnav","Arun","Aryan","Ashish","Ashok","Ashwin","Atharv","Atul","Avinash","Ayush","Bharat","Bhaskar","Bhavesh","Bhim","Brijesh","Chandra","Chetan","Chirag","Daksh","Darshan","Deepak","Dev","Devesh","Dhruv","Dinesh","Divyesh","Gagan","Ganesh","Gaurav","Gautam","Girish","Gopal","Govind","Hari","Harish","Harsh","Harshad","Hemant","Himanshu","Hitesh","Indra","Ishaan","Jagdish","Jai","Jatin","Jayesh","Jitendra","Kabir","Kailash","Kamal","Karan","Kartik","Keshav","Kiran","Kishore","Krishna","Kunal","Lakshman","Madhav","Mahesh","Manish","Manoj","Mayank","Mihir","Mohan","Mohit","Mukesh","Nakul","Narendra","Naveen","Nikhil","Nilesh","Nitin","Om","Pankaj","Parth","Prakash","Rohan"],
        female: ["Aadhya","Aanya","Aarti","Aditi","Aishwarya","Akanksha","Alka","Ambika","Amrita","Ananya","Anjali","Anju","Ankita","Anshu","Anu","Anushka","Aparna","Archana","Arpita","Asha","Ashwini","Avani","Barkha","Bhavana","Bhumika","Chitra","Damini","Deepa","Deepika","Deepti","Devika","Disha","Divya","Diya","Durga","Ekta","Gauri","Gayatri","Geeta","Harsha","Hema","Isha","Ishita","Jaya","Jyoti","Kajal","Kalpana","Kamini","Kanchan","Karishma","Kavita","Kiran","Kirti","Komal","Kriti","Lakshmi","Lata","Leela","Madhu","Madhuri","Mala","Mallika","Mamta","Manisha","Meena","Meenakshi","Meera","Megha","Mona","Naina","Nandini","Neela","Neelam","Neetu","Neha","Nidhi","Nikita","Nisha","Nitya","Padma","Pallavi","Parvati","Payal","Pooja","Poonam","Prabha","Pragya","Pratibha","Preeti","Prerna","Priya","Priyanka","Puja","Radha","Radhika","Ragini","Rajni","Rani","Rashmi","Rekha"],
        surnames: ["Sharma","Verma","Gupta","Malhotra","Bhatia","Saxena","Mehta","Chopra","Singh","Kumar","Patel","Shah","Joshi","Kulkarni","Deshmukh","Reddy","Nair","Menon","Iyer","Rao","Mishra","Pandey","Tiwari","Dubey","Shukla","Yadav","Chauhan","Rathore","Bansal","Agarwal","Kapoor","Khanna","Mittal","Jain","Bose","Sen","Das","Chatterjee","Banerjee","Mukherjee","Choudhary","Thakur","Sinha","Ghosh","Chakraborty","Bhat","Bhardwaj","Trivedi","Sengupta","Lal","Pillai","Shetty","Gowda","Prasad","Srinivasan"],
        geo: {
          citta: ["Delhi","Mumbai","Kolkata","Chennai","Bengaluru","Hyderabad","Pune","Ahmedabad","Jaipur","Lucknow","Varanasi","Agra","Ayodhya","Ujjain"],
          cittadina: ["Rishikesh","Haridwar","Udaipur","Jodhpur","Pushkar","Khajuraho","Hampi","Shimla","Darjeeling","Mysuru","Madurai","Puri"],
          villaggio: ["Malana","Kasol","Khimsar","Mawlynnong","Ziro","Gokarna","Kovalam","Kalpa","Mandawa","Tosh"],
          fiume: ["Ganga","Yamuna","Saraswati","Indus","Brahmaputra","Narmada","Tapti","Godavari","Krishna","Kaveri","Mahanadi","Chambal"],
          lago: ["Dal","Wular","Chilika","Vembanad","Pulicat","Loktak","Pushkar","Pichola","Nainital","Bhimtal","Pangong","Tsomgo"],
          montagna: ["Himalaya","Kailash","Kanchenjunga","Nanda Devi","Kamet","Trisul","Aravalli","Vindhya","Satpura","Nilgiri","Anamudi","Meru"],
          foresta: ["Sundarbans","Gir","Jim Corbett","Kaziranga","Bandipur","Kanha","Periyar","Ranthambore","Dandakaranya","Naimisharanya"],
          regione: ["Rajasthan","Punjab","Gujarat","Maharashtra","Kerala","Tamil Nadu","Bengal","Assam","Odisha","Kashmir","Malwa","Magadha"],
          isola: ["Andaman","Nicobar","Lakshadweep","Pamban","Elephanta","Majuli","Diu","Havelock","Neil","Baratang","Minicoy"]
        }
      },
      la: {
        label: "Latino",
        male: ["Aelius","Aemilius","Agrippa","Albinus","Antonius","Appius","Aquila","Aulus","Aurelius","Balbus","Brutus","Caecilius","Caesar","Caius","Calvus","Camillus","Cassius","Cato","Catullus","Celsus","Cicero","Claudius","Clemens","Cornelius","Crassus","Crispus","Curius","Decimus","Domitius","Drusus","Ennius","Fabius","Fabricius","Faustus","Felix","Flaccus","Flavius","Florianus","Fulvius","Gaius","Galba","Gallus","Germanicus","Gnaeus","Gracchus","Hadrianus","Horatius","Hortensius","Iulius","Iunius","Laelius","Lentulus","Lepidus","Licinius","Livius","Longinus","Lucanus","Lucius","Lucretius","Magnus","Manlius","Marcellus","Marcus","Marius","Martialis","Maximus","Maecenas","Metellus","Nero","Nerva","Numerius","Octavius","Otho","Ovidius","Paulus","Petronius","Plautus","Plinius","Pompeius","Pontius","Porcius","Priscus","Probus","Publius","Quintus","Regulus","Remus","Romulus","Rufus","Sallustius","Scipio","Sempronius","Seneca","Septimius","Servius","Sextus","Silvius","Tacitus","Tiberius","Titus"],
        female: ["Aelia","Aemilia","Agrippina","Alba","Antonia","Appia","Aquilia","Aurelia","Balbina","Caecilia","Camilla","Cassia","Caelia","Claudia","Clementia","Cornelia","Crispina","Decima","Diana","Domitia","Domitilla","Drusilla","Fabia","Fausta","Faustina","Flavia","Flora","Fulvia","Galla","Germana","Gratiana","Hadriana","Horatia","Hortensia","Iulia","Iunia","Laelia","Lavinia","Licinia","Livia","Longina","Lucia","Lucilla","Lucretia","Marcella","Marcia","Marina","Martia","Maxima","Messalina","Minerva","Naevia","Octavia","Ovidia","Paula","Paulina","Petronia","Plautia","Pompeia","Pontia","Porcia","Prisca","Priscilla","Proba","Publia","Quintia","Rhea","Rufina","Sabina","Salvia","Secunda","Sempronia","Sentia","Septima","Serena","Servilia","Sexta","Silvia","Sulpicia","Tacita","Terentia","Tertia","Tullia","Ulpia","Valeria","Varia","Velleia","Veneria","Verena","Veronica","Vesta","Vibia","Victoria","Virgilia","Virginia","Vitellia","Vivia","Volumnia","Zenobia"],
        surnames: ["Aurelius","Claudius","Cornelius","Fabius","Flavius","Iulius","Iunius","Valerius","Aemilius","Antonius","Caecilius","Calpurnius","Cassius","Domitius","Fulvius","Licinius","Livius","Lucretius","Manlius","Marcius","Marius","Octavius","Pompeius","Porcius","Sempronius","Sergius","Servilius","Sulpicius","Terentius","Tullius","Ulpius","Velleius","Vibius","Vitellius","Caesar","Cicero","Cato","Brutus","Scipio","Maximus","Agricola","Albinus","Aquilinus","Asinius","Atilius","Balbus","Calvus","Candidus","Florus","Gallus","Laetus","Niger","Rufinus","Silvanus"],
        geo: {
          citta: ["Roma","Ostia","Capua","Pompeii","Neapolis","Brundisium","Ravenna","Mediolanum","Aquileia","Carthago","Alexandria","Antiochia"],
          cittadina: ["Tibur","Praeneste","Tusculum","Arpinum","Verona","Patavium","Bononia","Florentia","Sena","Perusia","Volaterrae","Tarentum"],
          villaggio: ["Alba Longa","Gabii","Veii","Falerii","Caere","Tarquinii","Cures","Aricia","Lanuvium","Cora","Anxur","Minturnae"],
          fiume: ["Tiberis","Padus","Arnus","Rubico","Rhenus","Danubius","Rhodanus","Sequana","Iberus","Tagus","Nilus","Euphrates"],
          lago: ["Trasimenus","Benacus","Larius","Verbanus","Sabatinus","Vulsiniensis","Albanus","Nemorensis","Avernus","Fucinus","Lemannus"],
          montagna: ["Vesuvius","Aetna","Soracte","Algidus","Apenninus","Alpes","Pyrenaei","Olympus","Caucasus","Atlas","Taurus","Parnassus"],
          foresta: ["Silva Ciminia","Silva Hercynia","Silva Arduenna","Silva Sila","Silva Gallinaria","Silva Litana","Lucus Feroniae"],
          regione: ["Latium","Etruria","Campania","Samnium","Apulia","Calabria","Gallia","Hispania","Britannia","Germania","Illyricum","Graecia"],
          isola: ["Sicilia","Sardinia","Corsica","Ilva","Capreae","Aenaria","Melita","Creta","Cyprus","Rhodus","Lesbos","Britannia"]
        }
      },
      non: {
        label: "Norreno",
        male: ["Áki","Álfr","Ámundi","Án","Ari","Arinbjörn","Arnfinnr","Arnórr","Ásbjörn","Ásgeirr","Ásgrímr","Áslákr","Ásmundr","Atli","Auðunn","Baldvin","Bárðr","Bergr","Bersi","Bjarni","Björn","Bolli","Bragi","Brandr","Broddi","Brynjólfr","Dagr","Egill","Eilífr","Einarr","Eindriði","Eiríkr","Eldjárn","Erlendr","Erlingr","Eyjólfr","Eysteinn","Eyvindr","Finnr","Flosi","Freysteinn","Friðgeirr","Gamli","Gauti","Geirmundr","Geirr","Gestr","Gísli","Gizurr","Glúmr","Grettir","Grímr","Guðmundr","Gunnarr","Gunnlaugr","Guttormr","Hákon","Hálfdan","Halldórr","Hallfreðr","Hallr","Hallsteinn","Haraldr","Hárekr","Hávarðr","Héðinn","Helgi","Herjólfr","Hjalti","Hrafn","Hróaldr","Hrólfr","Hrútr","Höskuldr","Illugi","Ingimundr","Ingjaldr","Ívarr","Járnskeggi","Jörundr","Kálfr","Kári","Ketill","Kjartan","Knútr","Kolbeinn","Kolr","Kormákr","Leifr","Ljótr","Loðinn","Magnús","Már","Oddr","Ófeigr","Óláfr","Ormr","Órækja","Özurr","Ragnarr","Refr","Runólfr","Sámr","Sigurðr","Skeggi","Skúli","Snorri","Sölvi","Starkaðr","Steinarr","Steinn","Styrr","Sturla","Sveinn","Teitr","Tófi","Tryggvi","Ulfr","Úlfhéðinn","Vagn","Valgarðr","Végeirr","Vésteinn","Vigfúss","Þorbjörn","Þorfinnr","Þorgeirr","Þorgils","Þorgrímr","Þorkell","Þorleifr","Þormóðr","Þorsteinn","Þorvaldr","Þórarinn","Þórðr","Þórir","Þórólfr","Þráinn","Ögmundr","Önundr"],
        female: ["Aldís","Álfdís","Álfheiðr","Arnbjörg","Arnþrúðr","Ása","Ásdís","Ásgerðr","Áshildr","Áslaug","Ásný","Ástríðr","Auðr","Bera","Bergljót","Bergþóra","Björg","Borghildr","Bóthildr","Brynhildr","Dalla","Droplaug","Eðna","Eyja","Finna","Freydís","Friðgerðr","Geirlaug","Geirríðr","Gerðr","Gjaflaug","Gróa","Guðfinna","Guðný","Guðríðr","Guðrún","Gunnhildr","Gunnlöð","Gyða","Halla","Halldóra","Hallgerðr","Hallveig","Helga","Herdís","Hervör","Hildigunnr","Hildr","Hlíf","Hrefna","Hrodný","Hróðný","Inga","Ingibjörg","Ingigerðr","Ingileif","Ingiríðr","Ingunn","Ísgerðr","Jófríðr","Jórunn","Járngerðr","Katla","Kolfinna","Kolgríma","Lofthœna","Melkorka","Oddkatla","Oddný","Ólöf","Ósk","Rannveig","Ragnheiðr","Ragnhildr","Salbjörg","Signý","Sigríðr","Sigrún","Steingerðr","Steinunn","Steinvör","Svala","Svanhildr","Þóra","Þorbjörg","Þórdís","Þorfinna","Þorgerðr","Þórhalla","Þórhildr","Þórkatla","Þorlaug","Þórný","Þórunn","Þuríðr","Þyri","Úlfhildr","Una","Valgerðr","Vigdís","Yngvildr"],
        surnames: ["frá Hlöðum","frá Uppsölum","ór Vík","ór Sogni","af Ögðum","frá Borg","frá Reykjaholti","frá Odda","frá Hólum","af Mœri","af Hörðalandi","ór Þrándheimi","af Hálogalandi","frá Hlíðarenda","frá Bergþórshváli","frá Helgafelli","ór Dölum","af Upplöndum","frá Jaðri","frá Görðum","ór Orkneyjum","frá Laugum","frá Hjarðarholti","frá Mosfelli","frá Gilsbakka","ór Haukadal","af Rogalandi","ór Firðafylki","frá Skálholti","af Gautlandi","frá Kvernabrekku","ór Flóa"],
        geo: {
          citta: ["Niðaróss","Björgvin","Túnsberg","Uppsalir","Hróiskelda","Heiðabýr","Birka","Sigtúnir","Lundr","Ósló","Jórvík","Dyflinn"],
          cittadina: ["Kaupangr","Skíringssalr","Hlaðir","Borg","Skálholt","Hólar","Sarpsborg","Konungahella","Vébjörg","Ripar","Árós","Skarar"],
          villaggio: ["Oddi","Reykjaholt","Helgafell","Hjarðarholt","Laugar","Mosfell","Bergþórshváll","Hlíðarendi","Brattahlíð","Stiklarstaðir","Borgund","Gilsbakki"],
          fiume: ["Gautelfr","Raumelfr","Þjórsá","Hvítá","Ölfusá","Nið","Laxá","Markarfljót","Lagarfljót","Norðrá"],
          lago: ["Mjörs","Vænir","Vættir","Lögrinn","Þingvallavatn","Mývatn","Hópsvatn","Apavatn","Skorradalsvatn","Sognsær"],
          montagna: ["Dofrafjall","Hekla","Esja","Snæfell","Kjölr","Skjaldbreiðr","Herðubreið","Eiríksjökull","Ármannsfell","Lómagnúpr"],
          foresta: ["Myrkviðr","Eiðaskógr","Kolmörk","Tíviðr","Raumaskógr","Þelamörk","Hallormsskógr","Vaglaskógr"],
          regione: ["Hörðaland","Rogaland","Agðir","Mœrr","Hálogaland","Víkin","Gautland","Svíþjóð","Jótland","Skáney","Þrœndalög","Upplönd"],
          isola: ["Ísland","Grœnland","Orkneyjar","Hjaltland","Færeyjar","Suðreyjar","Mön","Gotland","Borgundarholmr","Selund","Fjón","Drangey"]
        }
      }
    };

    function estimateSyllables(word) {
      const normalized = String(word).normalize("NFC").toLocaleLowerCase();
      const nuclei = normalized.match(/[aeiouyàáâäãåæèéêëìíîïòóôöõøùúûüÿāēīōūăîșț]/giu);
      return nuclei ? nuclei.length : 0;
    }

    function quantile(values, q) {
      if (!values.length) return 2;
      const sorted = [...values].sort((a, b) => a - b);
      return sorted[Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * q)))];
    }

    function getComplexityBounds(words, complexity) {
      const counts = words.map(estimateSyllables).filter(n => n > 0);
      if (!counts.length || complexity === "all") return { min: 1, max: 8 };
      const q25 = quantile(counts, 0.25);
      const q33 = quantile(counts, 0.33);
      const q67 = quantile(counts, 0.67);
      const q75 = quantile(counts, 0.75);
      if (complexity === "short") return { min: 1, max: Math.max(1, q33) };
      if (complexity === "long") return { min: Math.max(2, q67), max: Math.max(q67, quantile(counts, 0.90) + 1) };
      return { min: Math.max(1, q25), max: Math.max(q25, q75) };
    }

    const LANGUAGE_PROFILES = {
      it: { label: "Italiano", vowels: "aeiouàèéìòù", allowed: "a-zàèéìòù", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["br","cr","dr","fr","gr","pr","tr","bl","cl","fl","gl","pl","sc","sch","sp","st","str"], codas: ["nd","nt","rt","st","rd","lt","rn","rs"], syllableWeights: { "1": 0.12, "2": 0.48, "3": 0.3, "4": 0.1 }, endings: ["a","e","i","o","à","ù"] },
      fr: { label: "Francese", vowels: "aeiouyàâæéèêëîïôœùûüÿ", allowed: "a-zàâæçéèêëîïôœùûüÿ", maxVowelRun: 3, maxConsonantRun: 3, onsets: ["bl","br","ch","cl","cr","dr","fl","fr","gl","gn","gr","ph","pl","pr","qu","sc","sch","sp","st","tr","vr"], codas: ["ct","nd","nt","rd","rt","st","rs","ch","ph","gn","que","x"], syllableWeights: { "1": 0.18, "2": 0.48, "3": 0.25, "4": 0.09 }, endings: ["e","es","é","et","on","in","ier","elle"] },
      en: { label: "Inglese", vowels: "aeiouy", allowed: "a-z", maxVowelRun: 3, maxConsonantRun: 4, onsets: ["bl","br","ch","cl","cr","dr","fl","fr","gl","gr","ph","pl","pr","qu","sc","sh","sk","sl","sm","sn","sp","st","str","sw","th","tr","tw","wh","wr","kn"], codas: ["ct","ft","ld","lf","lk","lm","lp","lt","mp","nd","ng","nk","nt","pt","rd","rf","rk","rl","rm","rn","rp","rt","sk","sp","st","th"], syllableWeights: { "1": 0.16, "2": 0.48, "3": 0.26, "4": 0.1 }, endings: ["a","e","y","er","en","on","son","ley"] },
      de: { label: "Tedesco", vowels: "aeiouyäöü", allowed: "a-zäöüß", maxVowelRun: 3, maxConsonantRun: 4, onsets: ["bl","br","ch","dr","fl","fr","gl","gr","kl","kn","kr","pf","ph","pl","pr","qu","sch","schl","sm","sp","st","str","tr","zw"], codas: ["ch","cht","ck","ft","ld","lf","lm","ln","lp","ls","lt","mp","nd","ng","nk","nt","pf","rft","rk","rm","rn","rt","st","sch","tz"], syllableWeights: { "1": 0.14, "2": 0.5, "3": 0.27, "4": 0.09 }, endings: ["e","en","er","el","ig","ich","mann","berg"] },
      es: { label: "Spagnolo", vowels: "aeiouáéíóúü", allowed: "a-záéíóúüñ", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["bl","br","ch","cl","cr","dr","fl","fr","gl","gr","ll","pl","pr","qu","rr","tr"], codas: ["d","l","n","r","s","x","y","z","nd","nt","rt","st"], syllableWeights: { "1": 0.12, "2": 0.5, "3": 0.29, "4": 0.09 }, endings: ["a","e","o","as","es","os","ez","ón"] },
      pt: { label: "Portoghese", vowels: "aeiouáâãàéêíóôõúü", allowed: "a-záâãàçéêíóôõúü", maxVowelRun: 3, maxConsonantRun: 3, onsets: ["bl","br","ch","cl","cr","dr","fl","fr","gl","gr","lh","nh","pl","pr","qu","tr"], codas: ["l","m","n","r","s","x","z","ns","rs","st","nd","nt"], syllableWeights: { "1": 0.12, "2": 0.48, "3": 0.3, "4": 0.1 }, endings: ["a","e","o","ão","im","el","es"] },
      zh: { label: "Cinese (pinyin)", vowels: "aeiouü", allowed: "a-zü", maxVowelRun: 3, maxConsonantRun: 2, onsets: ["ch","sh","zh"], codas: ["ng","n","r"], syllableWeights: { "1": 0.28, "2": 0.54, "3": 0.15, "4": 0.03 }, endings: ["a","an","ang","ao","ei","en","eng","i","ian","iao","in","ing","ong","ou","u"] },
      ja: { label: "Giapponese (romaji)", vowels: "aeiou", allowed: "a-z", maxVowelRun: 2, maxConsonantRun: 2, onsets: ["ch","sh","ts","ky","gy","ny","hy","by","py","my","ry","j"], codas: ["n"], syllableWeights: { "1": 0.12, "2": 0.5, "3": 0.3, "4": 0.08 }, endings: ["a","i","o","u","ko","mi","to","ya","na","shi"] },
      ar: { label: "Arabo (traslitterazione)", vowels: "aeiouāīū", allowed: "a-zāīūḥḫṣḍṭẓʿʾ", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["kh","sh","gh","th","dh","ḥ","ṣ","ḍ","ṭ","ẓ"], codas: ["b","d","f","k","l","m","n","r","s","t","z","ḥ","q","sh","kh"], syllableWeights: { "1": 0.1, "2": 0.42, "3": 0.34, "4": 0.14 }, endings: ["a","ah","an","ar","id","im","in","ir","ud"] },
      tr: { label: "Turco", vowels: "aeıioöuü", allowed: "a-zçğıöşü", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["br","dr","fl","fr","gl","gr","kl","kr","pl","pr","sl","sm","sp","st","tr","y","ç","ş"], codas: ["ç","k","l","m","n","r","s","t","z","nd","nt","rt","st"], syllableWeights: { "1": 0.14, "2": 0.5, "3": 0.27, "4": 0.09 }, endings: ["a","e","ı","i","o","u","k","n","r"] },
      sw: { label: "Swahili", vowels: "aeiou", allowed: "a-z", maxVowelRun: 2, maxConsonantRun: 2, onsets: ["ch","dh","gh","kh","mb","nd","ng","nj","ny","sh","th","tw","zw"], codas: [""], syllableWeights: { "1": 0.08, "2": 0.46, "3": 0.34, "4": 0.12 }, endings: ["a","e","i","o","u"] },
      he: { label: "Ebraico (traslitterazione)", vowels: "aeiou", allowed: "a-z", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["ch","kh","sh","ts","tz"], codas: ["d","k","l","m","n","r","t","v","z","kh","sh"], syllableWeights: { "1": 0.1, "2": 0.46, "3": 0.32, "4": 0.12 }, endings: ["a","el","iah","iel","im","on","or"] },
      ko: { label: "Coreano (romanizzazione)", vowels: "aeiou", allowed: "a-z", maxVowelRun: 2, maxConsonantRun: 2, onsets: ["ch","j","kh","ph","sh","th"], codas: ["k","l","m","n","ng","p","t"], syllableWeights: { "1": 0.12, "2": 0.58, "3": 0.25, "4": 0.05 }, endings: ["a","e","i","in","jun","min","seo","un"] },
      ru: { label: "Russo / slavo", vowels: "aeiouyáéíóú", allowed: "a-záéíóú", maxVowelRun: 2, maxConsonantRun: 4, onsets: ["bl","br","ch","dv","gl","gr","kh","kl","kr","mn","pn","pr","sh","sk","sl","sm","sn","sp","st","str","sv","ts","zh","zd","zv"], codas: ["cht","kt","lk","lm","ln","lt","nd","ng","nk","nt","rd","rk","rm","rn","rt","sk","st","vsk","zh"], syllableWeights: { "1": 0.12, "2": 0.45, "3": 0.31, "4": 0.12 }, endings: ["a","ev","in","ov","sky","ski","y","yn"] },
      pl: { label: "Polacco", vowels: "aeiouyąęó", allowed: "a-ząćęłńóśźż", maxVowelRun: 2, maxConsonantRun: 4, onsets: ["bł","br","ch","cz","dr","dz","dź","dż","fr","gr","kr","pr","prz","rz","sk","sł","sm","sp","st","str","sz","tr","wł","wr","ź","ż"], codas: ["ść","ć","cz","dź","ł","ń","rz","sk","st","sz","w","z"], syllableWeights: { "1": 0.1, "2": 0.44, "3": 0.34, "4": 0.12 }, endings: ["a","ek","ik","ski","ska","ów","icz","czyk"] },
      no: { label: "Scandinavo / norreno", vowels: "aeiouyæøåöä", allowed: "a-zæøåöä", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["bj","br","dr","fj","fl","fr","gj","gr","hj","hl","hr","kj","kl","kr","sk","sl","sn","sp","st","sv","tj","tr"], codas: ["ft","ld","lm","nd","ng","nk","nt","rd","rk","rn","rt","sk","st"], syllableWeights: { "1": 0.14, "2": 0.48, "3": 0.28, "4": 0.1 }, endings: ["a","e","en","heim","son","stad","ulf"] },
      ga: { label: "Celtico / gaelico", vowels: "aeiouáéíóú", allowed: "a-záéíóú", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["bh","ch","dh","fh","gh","kh","mh","ph","sh","th","br","cl","cr","dr","fl","fr","gr","pl","pr","sl","sm","sn","sp","st","tr"], codas: ["ch","dh","gh","ll","nn","rr","sh","th","bh","mh","nd","nt"], syllableWeights: { "1": 0.12, "2": 0.48, "3": 0.29, "4": 0.11 }, endings: ["a","ach","an","án","een","in","on","yn"] },
      el: { label: "Greco moderno", vowels: "aeiouyáéíóú", allowed: "a-záéíóú", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["av","ch","dh","dr","fl","fr","gl","gr","kl","kr","ks","mn","ps","sk","sp","st","str","th","tr","vr","x"], codas: ["ks","nd","nt","os","s","ts","x"], syllableWeights: { "1": 0.12, "2": 0.47, "3": 0.31, "4": 0.1 }, endings: ["a","as","es","is","os","ou"] },
      grc: { label: "Greco antico (traslitterazione)", vowels: "aeiouyāēīōū", allowed: "a-zāēīōū", maxVowelRun: 3, maxConsonantRun: 3, onsets: ["ch","kh","ph","ps","pt","rh","th","br","dr","gr","kr","pl","pr","sk","sp","st","str","tr"], codas: ["ks","n","r","s","t","x","ps"], syllableWeights: { "1": 0.1, "2": 0.42, "3": 0.34, "4": 0.14 }, endings: ["a","as","es","ios","on","os","us"] },
      hi: { label: "Hindi / sanscrito (romanizzazione)", vowels: "aeiouāīūṛṝḷ", allowed: "a-zāīūṛṝḷṃṅñṭḍṇśṣḥ", maxVowelRun: 2, maxConsonantRun: 4, onsets: ["bh","ch","dh","gh","jh","kh","ph","sh","th","ṭh","ḍh","pr","tr","kr","gr","jñ"], codas: ["ṃ","ṅ","ṇ","n","m","r","s","t","k","h"], syllableWeights: { "1": 0.08, "2": 0.38, "3": 0.36, "4": 0.18 }, endings: ["a","ā","i","ī","an","as","esh","endra"] },
      la: { label: "Latino", vowels: "aeiouyāēīōū", allowed: "a-zāēīōū", maxVowelRun: 2, maxConsonantRun: 3, onsets: ["bl","br","ch","cl","cr","dr","fl","fr","gl","gr","ph","pl","pr","qu","sc","sp","st","str","tr"], codas: ["bs","ct","ll","lm","lt","mn","nd","nt","ps","pt","rd","rs","rt","st","x"], syllableWeights: { "1": 0.1, "2": 0.46, "3": 0.32, "4": 0.12 }, endings: ["a","ae","ius","ia","io","is","or","us"] }
    };

    const LANGUAGE_NUCLEI = {
      it: ["ia","ie","io","iu","ua","ue","uo"],
      fr: ["ai","au","ei","eu","oi","ou","eau"],
      en: ["ai","au","ea","ee","ei","ie","oa","oo","ou","ow","ue"],
      de: ["ae","ai","au","äu","ei","eu","ie","oe","ui"],
      es: ["ai","au","ei","eu","ia","ie","io","ua","ue","ui"],
      pt: ["ai","ão","ãe","au","ei","eu","ia","ie","io","oi","ou","ui"],
      zh: ["ai","ao","ei","ia","iao","ie","iu","ou","ua","uai","ui","uo","üe"],
      ja: ["ai","ei","oi","ui","ou"],
      ar: ["ai","au","ay","ia","ua"],
      tr: ["ai","ay","ei","ey","oi","öy","ui","üy"],
      sw: ["ai","au","ei","ua"],
      he: ["ai","ei","ia","ie","oi","ua"],
      ko: ["ae","eo","eu","oe","ui","ya","yeo","yo","yu"],
      ru: ["ai","au","ei","ia","ie","io","oi","ui"],
      pl: ["au","ia","ie","io","oi","ój","ów","uy"],
      no: ["ei","øy","au","ai"],
      ga: ["ae","ao","ea","eo","ia","io","ua"],
      el: ["ai","ei","oi","ou","av","ev","ia","io"],
      grc: ["ai","au","ei","eu","oi","ou","ui"],
      hi: ["ai","au","ia","ie","ya","ye","yo"],
      la: ["ae","au","ei","eu","oe","ui"]
    };

    function getLanguageProfile(lang) {
      return LANGUAGE_PROFILES[lang] || LANGUAGE_PROFILES.en;
    }

    function getBoundaryCluster(word, side, vowels) {
      const chars = [...word.toLocaleLowerCase()];
      if (side === "start") {
        let i = 0;
        while (i < chars.length && !vowels.includes(chars[i])) i++;
        return chars.slice(0, i).join("");
      }
      let i = chars.length - 1;
      while (i >= 0 && !vowels.includes(chars[i])) i--;
      return chars.slice(i + 1).join("");
    }

    function validateLanguageForm(word, lang) {
      const profile = getLanguageProfile(lang);
      const value = String(word).normalize("NFC").toLocaleLowerCase();
      const allowed = new RegExp(`^[${profile.allowed}]+$`, "u");
      if (!allowed.test(value)) return false;

      const vowelClass = [...profile.vowels].map(ch => ch.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")).join("");
      const vowelRun = new RegExp(`[${vowelClass}]{${profile.maxVowelRun + 1},}`, "iu");
      if (vowelRun.test(value)) return false;
      const nuclei = LANGUAGE_NUCLEI[lang] || [];
      const vowelSequences = value.match(new RegExp(`[${vowelClass}]{2,}`, "giu")) || [];
      const unusualNucleus = vowelSequences.some(sequence => !nuclei.includes(sequence));
      if (unusualNucleus && Math.random() > 0.55) return false;

      const consonantClass = `[^${vowelClass}]`;
      if (new RegExp(`${consonantClass}{${profile.maxConsonantRun + 1},}`, "iu").test(value)) return false;

      const onset = getBoundaryCluster(value, "start", profile.vowels);
      const coda = getBoundaryCluster(value, "end", profile.vowels);
      if (onset.length > profile.maxConsonantRun || coda.length > profile.maxConsonantRun) return false;
      const uncommonBoundary =
        (onset.length > 1 && !profile.onsets.includes(onset)) ||
        (coda.length > 1 && !profile.codas.includes(coda));
      if (uncommonBoundary && Math.random() > 0.42) return false;

      const syllables = estimateSyllables(value);
      const weight = profile.syllableWeights[String(syllables)] || 0.02;
      const maxWeight = Math.max(...Object.values(profile.syllableWeights));
      if (Math.random() > weight / maxWeight) return false;
      const familiarEnding = profile.endings.some(ending => value.endsWith(ending));
      if (!familiarEnding && Math.random() > 0.72) return false;
      return true;
    }

    class MarkovChain {
      constructor(order = 3, complexity = "all") {
        this.order = Math.max(2, Math.min(3, Number(order) || 3));
        this.complexity = complexity;
        this.transitions = new Map();
        this.sourceSet = new Set();
        this.minLen = 3;
        this.maxLen = 18;
        this.avgLen = 0;
        this.syllableBounds = { min: 1, max: 8 };
      }

      train(words) {
        const normalized = [...new Set((words || [])
          .map(w => String(w).normalize("NFC").trim().toLocaleLowerCase())
          .filter(w => /^[\p{L}][\p{L}'’-]{1,}$/u.test(w))
          .map(w => w.replace(/[’'-]/gu, ""))
          .filter(w => /^[\p{L}]{3,}$/u.test(w)))];

        if (!normalized.length) return;

        const bounds = getComplexityBounds(normalized, this.complexity);
        let cleanWords = normalized.filter(w => {
          const syllables = estimateSyllables(w);
          return syllables >= bounds.min && syllables <= bounds.max;
        });
        const usedFallbackCorpus = cleanWords.length < 24;
        if (usedFallbackCorpus) cleanWords = normalized;
        this.syllableBounds = usedFallbackCorpus
          ? { min: Math.max(1, Math.min(...cleanWords.map(estimateSyllables))), max: Math.max(...cleanWords.map(estimateSyllables)) }
          : getComplexityBounds(cleanWords, this.complexity);
        if (this.syllableBounds.min > this.syllableBounds.max) {
          this.syllableBounds = { min: 1, max: 8 };
        }

        let totalLen = 0;
        for (const word of cleanWords) {
          this.sourceSet.add(word);
          totalLen += [...word].length;
          const padded = "^".repeat(this.order) + word + "$";
          for (let i = this.order; i < padded.length; i++) {
            const nextChar = padded[i];
            for (let size = 1; size <= this.order; size++) {
              const context = padded.slice(i - size, i);
              if (!this.transitions.has(context)) this.transitions.set(context, []);
              this.transitions.get(context).push(nextChar);
            }
          }
        }

        this.avgLen = totalLen / cleanWords.length;
        const lengths = cleanWords.map(w => [...w].length);
        this.minLen = Math.max(3, quantile(lengths, 0.10) - 3);
        this.maxLen = Math.min(18, quantile(lengths, 0.90) + 4);
      }

      isValidForLang(word, lang) {
        const length = [...word].length;
        if (length < this.minLen || length > this.maxLen) return false;
        if (this.sourceSet.has(word)) return false;
        const syllables = estimateSyllables(word);
        if (syllables < this.syllableBounds.min || syllables > this.syllableBounds.max) return false;

        const profile = getLanguageProfile(lang);
        const vowelClass = [...profile.vowels].map(ch => ch.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")).join("");
        const vowelPattern = new RegExp(`[${vowelClass}]`, "iu");
        const consonantPattern = `[^${vowelClass}]`;
        if (!vowelPattern.test(word)) return false;
        if (/(.)\1\1/u.test(word)) return false;
        if (new RegExp(`[${vowelClass}]{${profile.maxVowelRun + 2},}`, "iu").test(word)) return false;
        if (new RegExp(`${consonantPattern}{${profile.maxConsonantRun + 2},}`, "iu").test(word)) return false;
        if (!validateLanguageForm(word, lang)) return false;
        return true;
      }

      generate(lang, maxAttempts = 220) {
        const startState = "^".repeat(this.order);
        if (!this.transitions.has(startState)) return null;

        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          let context = startState;
          let result = "";
          let ended = false;
          for (let steps = 0; steps < 24; steps++) {
            let choices = null;
            for (let size = Math.min(this.order, context.length); size >= 1; size--) {
              const candidate = context.slice(-size);
              if (this.transitions.has(candidate)) {
                choices = this.transitions.get(candidate);
                break;
              }
            }
            if (!choices || !choices.length) break;
            const nextChar = choices[Math.floor(Math.random() * choices.length)];
            if (nextChar === "$") { ended = true; break; }
            result += nextChar;
            context = (context + nextChar).slice(-this.order);
          }
          if (ended && this.isValidForLang(result, lang)) return capitalize(result.normalize("NFC"));
        }
        return null;
      }
    }

    const MARKOV_CACHE = new Map();
    const RECENT_MARKOV = new Map();

    function extractGeoCorpus(places) {
      const ignored = /^(di|da|de|del|dello|della|delle|dei|san|santa|sankt|saint|monte|mount|lago|lac|lake|loch|rio|río|fiume|forêt|forest|foresta|selva|bosco|isola|isle|isla|ilha|baia|bay|bahía|baía|golfo|cabo|cape|capo|val|valle|serra|sierra|pico|pic|puy|new|old|bad|neu|alt|vila|são|ciudad|pueblo|aldea|laguna|lagoa|mata|floresta|bosque|bucht|insel|fluss|col|mont|grand|petit|upper|lower|high|mill|oak|green|north|south|east|west|puszcza|bory|zatoka|wyspa|mifratz|iyei|jabal|dağı|national|älv)$/iu;
      const words = [];
      for (const place of (places || [])) {
        const parts = String(place).normalize("NFC").split(/[\s'’\-]+/u);
        for (const part of parts) {
          const token = part.replace(/[^\p{L}]/gu, "");
          if ([...token].length >= 3 && !ignored.test(token)) words.push(token);
        }
      }
      return [...new Set(words.map(w => w.toLocaleLowerCase()))];
    }

    function normalizeMarkovCorpus(entries) {
      const seen = new Set();
      const result = [];
      for (const entry of (entries || [])) {
        const token = String(entry ?? "")
          .normalize("NFC")
          .trim()
          .toLocaleLowerCase()
          .replace(/[’'\s-]+/gu, "")
          .replace(/[^\p{L}]/gu, "");
        if ([...token].length < 3 || !/^[\p{L}]+$/u.test(token) || seen.has(token)) continue;
        seen.add(token);
        result.push(token);
      }
      return result;
    }

    function getMarkovCorpus(db, bucketKey) {
      let entries;
      if (bucketKey === "male") entries = db.male || [];
      else if (bucketKey === "female") entries = db.female || [];
      else if (bucketKey === "surnames") entries = db.surnames || [];
      else if (bucketKey.startsWith("geo:")) {
        const specific = extractGeoCorpus(db.geo?.[bucketKey.slice(4)] || []);
        entries = specific.length >= 24
          ? specific
          : [...specific, ...extractGeoCorpus(Object.values(db.geo || {}).flat())];
      } else entries = extractGeoCorpus(Object.values(db.geo || {}).flat());
      return normalizeMarkovCorpus(entries);
    }

    function getMarkovChain(lang, bucketKey, order, complexity = "all") {
      const cacheKey = `${lang}_${bucketKey}_${order}_${complexity}`;
      if (MARKOV_CACHE.has(cacheKey)) return MARKOV_CACHE.get(cacheKey);
      const db = REAL_DB[lang];
      if (!db) return new MarkovChain(order, complexity);
      const corpus = getMarkovCorpus(db, bucketKey);
      const chain = new MarkovChain(order, complexity);
      chain.train(corpus);
      MARKOV_CACHE.set(cacheKey, chain);
      return chain;
    }

    function editDistanceAtMostOne(a, b) {
      if (Math.abs(a.length - b.length) > 1) return false;
      let i = 0, j = 0, edits = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++edits > 1) return false;
        if (a.length > b.length) i++;
        else if (b.length > a.length) j++;
        else { i++; j++; }
      }
      if (i < a.length || j < b.length) edits++;
      return edits <= 1;
    }

    function generateMarkovName(lang, bucketKey, order, complexity = "all") {
      const cacheKey = `${lang}_${bucketKey}_${order}_${complexity}`;
      const recent = RECENT_MARKOV.get(cacheKey) || [];
      const tryChain = chain => {
        for (let i = 0; i < 28; i++) {
          const candidate = chain.generate(lang);
          if (!candidate) continue;
          const normalized = candidate.normalize("NFC").toLocaleLowerCase();
          const tooSimilar = recent.some(old => {
            const prior = old.toLocaleLowerCase();
            return normalized === prior || (Math.min(normalized.length, prior.length) >= 7 && editDistanceAtMostOne(normalized, prior));
          });
          if (tooSimilar) continue;
          const updated = [...recent, candidate].slice(-12);
          RECENT_MARKOV.set(cacheKey, updated);
          return candidate;
        }
        return null;
      };

      const primary = tryChain(getMarkovChain(lang, bucketKey, order, complexity));
      if (primary) return primary;
      if (order !== 2) return tryChain(getMarkovChain(lang, bucketKey, 2, complexity));
      return null;
    }

    const GEO_PREFIXES_BY_LANG = {
      it: { citta: ["San ", "Santa ", "Castel ", "Monte ", "Porto ", "Villa ", ""], cittadina: ["Borgo ", "Pieve ", "Rocca ", "Torre ", ""], villaggio: ["Colle ", "Pian ", "Cima ", ""], fiume: ["Fiume ", "Torrente ", "Rio "], lago: ["Lago di ", "Lago "], montagna: ["Monte ", "Punta ", "Cima ", "Corno "], foresta: ["Foresta di ", "Selva di ", "Bosco "], regione: ["Val ", "Terra di ", "Marca di ", ""], isola: ["Isola di ", "Baia di ", "Golfo di ", "Capo "] },
      fr: { citta: ["Saint-", "Mont", "Ville", "Beau", "Grand-", ""], cittadina: ["Bourg-", "Château-", "Val-", ""], villaggio: ["Pont-", "La ", "Le ", ""], fiume: ["La ", "Le "], lago: ["Lac de ", "Lac d'", "Étang de "], montagna: ["Mont ", "Pic de ", "Puy de ", "Col de "], foresta: ["Forêt de ", "Bois de "], regione: ["Pays de ", "Val de ", ""], isola: ["Île de ", "Baie de ", "Cap ", "Golfe de "] },
      en: { citta: ["New ", "North ", "South ", "West ", "East ", ""], cittadina: ["Old ", "Upper ", "Lower ", "Little ", ""], villaggio: ["High ", "Green ", "Oak ", "Mill ", ""], fiume: ["River ", ""], lago: ["Lake ", "Loch "], montagna: ["Mount ", "Ben ", "Peak of "], foresta: ["", ""], regione: ["", ""], isola: ["Isle of ", "Bay of ", "Cape ", "Port "] },
      de: { citta: ["Alt", "Neu", "Groß", "Ober", "Unter", ""], cittadina: ["Bad ", "Klein", "Hohen", ""], villaggio: ["Sankt ", "Nieder", "Wald", ""], fiume: ["Fluss ", ""], lago: [""], montagna: [""], foresta: [""], regione: [""], isola: ["Insel ", "Bucht von ", ""] },
      es: { citta: ["San ", "Santa ", "Ciudad ", "Villa", ""], cittadina: ["Pueblo ", "Puerto ", "Fuente ", ""], villaggio: ["Aldea de ", "El ", "La ", ""], fiume: ["Río "], lago: ["Lago de ", "Laguna de "], montagna: ["Sierra de ", "Pico de ", "Monte "], foresta: ["Bosque de ", "Selva de "], regione: ["Valle de ", "Tierra de ", ""], isola: ["Isla de ", "Bahía de ", "Cabo ", "Golfo de "] },
      pt: { citta: ["São ", "Santa ", "Vila ", "Porto ", ""], cittadina: ["Aldeia de ", "Forte de ", ""], villaggio: ["Quinta do ", "Casal de ", ""], fiume: ["Rio "], lago: ["Lagoa de ", "Lago "], montagna: ["Serra de ", "Pico do ", "Monte "], foresta: ["Mata de ", "Floresta de "], regione: ["Vale do ", "Terras de ", ""], isola: ["Ilha de ", "Baía de ", "Cabo "] },
      zh: { citta: ["Xin ", "Bei ", "Nan ", "Dong ", "Xi ", ""], cittadina: ["Gu ", "Ping ", "Qing ", ""], villaggio: ["Cun ", "Xiang ", ""], fiume: ["He ", "Jiang "], lago: ["Hu ", "Hai "], montagna: ["Shan ", "Feng "], foresta: ["Lin ", "Senlin "], regione: [""], isola: ["Dao ", "Wan "] },
      ja: { citta: ["Shin-", "Kita-", "Minami-", "Higashi-", "Nishi-", ""], cittadina: ["Ko-", "Kami-", "Shimo-", ""], villaggio: [""], fiume: [""], lago: [""], montagna: [""], foresta: [""], regione: [""], isola: [""] },
      ar: { citta: ["Al-", "Dar ", "Madinat ", ""], cittadina: ["Qasr ", "Beit ", ""], villaggio: ["Kafr ", "Wadi ", ""], fiume: ["Nahr ", "Wadi "], lago: ["Buhayrat ", ""], montagna: ["Jabal ", ""], foresta: ["Ghabat ", ""], regione: [""], isola: ["Jazirat ", "Khalij ", "Ras "] },
      tr: { citta: ["Yeni ", "Büyük ", "Kuzey ", ""], cittadina: ["Küçük ", "Eski ", ""], villaggio: [""], fiume: [""], lago: [""], montagna: [""], foresta: [""], regione: [""], isola: [""] },
      sw: { citta: ["Mji wa ", "Bandari ya ", ""], cittadina: ["Kijiji cha ", ""], villaggio: [""], fiume: ["Mto ", ""], lago: ["Ziwa ", ""], montagna: ["Mlima ", ""], foresta: ["Msitu wa ", ""], regione: ["Bonde la ", ""], isola: ["Kisiwa cha ", "Ghuba ya "] },
      he: { citta: ["Kiryat ", "Tel ", "Ramat ", ""], cittadina: ["Beit ", "Kfar ", ""], villaggio: ["Ein ", "Neve ", ""], fiume: ["Nachal ", ""], lago: ["Yam ", "Agam "], montagna: ["Har ", ""], foresta: ["Yaar ", ""], regione: ["Emek ", ""], isola: ["I ", "Mifratz "] },
      ko: { citta: ["Sin-", "Buk-", "Nam-", ""], cittadina: ["Gu-", "Sang-", ""], villaggio: [""], fiume: [""], lago: [""], montagna: [""], foresta: [""], regione: [""], isola: [""] },
      ru: { citta: ["Novy ", "Stary ", "Severo", "Yuzhno", ""], cittadina: ["Veliky ", "Maly ", "Krasno", ""], villaggio: [""], fiume: ["Reka ", ""], lago: ["Ozero ", ""], montagna: ["Gora ", "Pik "], foresta: ["Les ", "Tayga "], regione: [""], isola: ["Ostrov ", "Zaliv "] },
      pl: { citta: ["Nowy ", "Stary ", "Wielki ", ""], cittadina: ["Mały ", "Górna ", "Dolna ", ""], villaggio: [""], fiume: ["Rzeka ", ""], lago: ["Jezioro ", ""], montagna: ["Góra ", "Szczyt "], foresta: ["Puszcza ", "Las "], regione: ["Ziemia ", ""], isola: ["Wyspa ", "Zatoka "] },
      no: { citta: ["Ny ", "Nord", "Sør", "Vest", "Øst", ""], cittadina: ["Gamle ", "Stor", "Lille", ""], villaggio: [""], fiume: [""], lago: [""], montagna: [""], foresta: [""], regione: [""], isola: [""] },
      ga: { citta: ["Baile ", "Dun ", "Cill ", ""], cittadina: ["Bally", "Kil", "Inver", ""], villaggio: ["Glen ", "Carrick", ""], fiume: ["Abhainn ", ""], lago: ["Lough ", "Loch "], montagna: ["Ben ", "Slieve ", "Sliabh "], foresta: ["Coill ", "Glen "], regione: ["Tir ", ""], isola: ["Inis ", "Inish ", "Isle of "] },
      el: { citta: ["Nea ", "Palaia ", "Ano ", "Kato ", ""], cittadina: ["Agios ", "Agia ", "Mega ", ""], villaggio: [""], fiume: ["Potamos ", ""], lago: ["Limni ", ""], montagna: ["Oros ", ""], foresta: ["Dasos ", ""], regione: [""], isola: ["Nisos ", "Kolpos "] },
      grc: { citta: ["Nea ", "Palaia ", ""], cittadina: [""], villaggio: [""], fiume: ["Potamos ", ""], lago: ["Limne ", ""], montagna: ["Oros ", ""], foresta: ["Hyle ", ""], regione: [""], isola: ["Nesos ", "Kolpos "] },
      hi: { citta: ["Naya ", "Purana ", "Maha", ""], cittadina: ["Shri ", "Devi ", ""], villaggio: ["Gram ", ""], fiume: ["Nadi ", ""], lago: ["Jheel ", "Tal "], montagna: ["Parvat ", "Giri "], foresta: ["Van ", "Aranya "], regione: ["Pradesh ", ""], isola: ["Dweep ", ""] },
      la: { citta: ["Nova ", "Vetus ", "Magna ", ""], cittadina: ["Forum ", "Castrum ", "Colonia ", ""], villaggio: ["Vicus ", "Pagus ", ""], fiume: ["Flumen ", "Amnis "], lago: ["Lacus ", ""], montagna: ["Mons ", ""], foresta: ["Silva ", "Lucus "], regione: ["Regio ", "Terra ", ""], isola: ["Insula ", "Sinus ", "Promontorium "] }
    };

    /* =====================================================================
       MOTORE HIGH FANTASY (8 razze)
       ===================================================================== */
    const FANTASY_RACES = {
      orchi: { label: "Orchi", onset: ["g","k","kr","gr","dr","th","gh","z","br","m","n","r","sh","sk","ug","ur","v"], nucleus: ["a","o","u","aa","ou","uu"], coda: ["g","k","r","z","th","kh","gh","rn","rk","sh","m"], maleEnd: ["uk","ok","ag","og","ash","ush","gor","nar","mok","rak","zog","gul"], femaleEnd: ["a","ga","ka","ra","za","gra","sha","ura","na","oga"], surnameEnd: ["gor","mak","zog","rak","kul","gash","bur","duk","nar","tok","krag","mash","zhar","vuk"], epithets: ["Spaccacrani","Zanna di Ferro","Pugno Rosso","del Clan Ombra","Sanguenero","Spezzascudi","Occhio di Brace","Mordilupo","Urlatempesta","Spezzaossa","Pugnodiferro","Zannarotta","del Clan Cenere","Pellediroccia","Schiacciateschi","Bevisangue","Lama Grezza","Furia Cieca","del Picco Rosso","Mangiacarne","Spezzalance","Mordifiera","Zanna d'Ossidiana","Passo Pesante","del Clan Zanna","Pugnospaccato","Occhio di Sangue","Tagliagole","Spezzacollo","Schiaccianani","del Clan Ferro","Pelle d'Orso","Zanna Nera","Spezzamuri","Urladiguerra","Mano Rossa"], geoEnd: ["'gor","'kaz","-thak","gash","dur","mok","krag","zhar","gul","ruk"] },
      elfi: { label: "Elfi", onset: ["l","el","al","th","s","sil","f","v","n","m","c","ce","ly","ae","ei","fa","gl","gal","ir","or"], nucleus: ["a","e","i","ae","ia","ea","ie","ui","ei"], coda: ["l","n","r","s","th",""], maleEnd: ["ion","las","dil","dir","el","or","fin","eth","ian","ril","nor","wen"], femaleEnd: ["iel","ien","wen","riel","lith","na","ra","a","ia","is","elle","eth"], surnameEnd: ["iel","ion","dil","nor","las","mar","vel","thas","rion","sil","driel","lor","var","wen"], epithets: ["Fronde d'Argento","Canto di Stella","Passo Silente","Lume di Luna","Velo d'Aurora","Ramo d'Oro","Sussurro del Vento","Occhio d'Eternità","Foglia d'Autunno","Sorgente Chiara","Arco di Tasso","Alba d'Argento","Ombra di Betulla","Canto dell'Onda","Lama di Cristallo","Raggio di Sera","Velo di Nebbia","Stelo di Giada","Passo di Rugiada","Stella del Nord","Lacrima di Luna","Soffio di Primavera","Fronda Antica","Cuore di Bosco","Ala di Cigno","Velo d'Etere","Scintilla d'Alba","Canto dei Pini","Chioma d'Argento","Passo Lieve","Sogno di Giada","Lume di Stella"], geoEnd: ["lorn","driel","loth","vail","silon","thel","mar","ion","alen","orë","riel"] },
      umani: { label: "Umani", onset: ["b","c","d","f","g","h","j","k","l","m","n","p","r","s","t","v","w","br","cr","dr","gr","st","tr"], nucleus: ["a","e","i","o","u","ea","ai","oi"], coda: ["","r","l","n","d","t","s","rn"], maleEnd: ["ric","ard","ald","en","on","us","an","ian","or","win","bert","mont"], femaleEnd: ["a","ia","ina","ena","is","el","yn","ora","ara","beth","lyn"], surnameEnd: ["son","ton","ford","wood","ridge","mond","hart","berg","feld","more","hall","ley","well","ston"], epithets: ["di Valbianca","il Fedele","Casato Corvo","Lama d'Argento","del Passo Alto","Scudo del Nord","Cuore di Quercia","di Pietragrigia","Casato Falco","Mano di Ferro","di Bosco Scuro","il Saggio","Spada d'Oro","del Ponte Antico","Casato Leone","l'Audace","di Riva Verde","Guardia d'Alba","Casato Lupo","del Monte Nero","il Giusto","di Porto Vecchio","Lancia Veloce","Casato Cervo","del Fiume Largo","Cuore d'Acciaio","di Torre Alta","il Valoroso","Casato Grifone","di Valle d'Oro","Scudo Fermo","di Rocca Bianca","Casato Cigno","del Vento","il Viandante","di Campofiorito"], geoEnd: ["hold","keep","bridge","port","val","ford","guard","mark","crest","spire","gate"] },
      elementali: { label: "Elementali", onset: ["a","ae","v","s","sh","z","fl","py","ign","aq","th","r","l","k","kr","os","ur","ph"], nucleus: ["a","e","i","o","u","ae","io","ua","eo","ai"], coda: ["s","r","l","n","x","z",""], maleEnd: ["os","us","ax","ix","ion","or","ar","esh","urn","ael","ith"], femaleEnd: ["is","a","ia","ea","ora","ira","ysa","ale","ura","eth","ine"], surnameEnd: ["flux","pyre","vort","lith","zeph","crag","tide","spark","frost","gale","shard","core"], epithets: ["del Flusso Eterno","Soffio di Cenere","Nucleo Ardente","Goccia d'Abisso","Spina di Cristallo","Vento Implacabile","Fiamma Fredda","Cuore di Magma","Onda Spezzata","Tuono Silente","Radice di Pietra","Scintilla d'Etere","Brina Eterna","Furia del Vuoto","Sussurro di Tempesta","Vortice d'Oro","Cenere Bianca","Marea Nera","Lama di Quarzo","Nube di Zolfo","Soffio di Gelo","Eco del Tuono","Punta di Granito","Scia di Fuoco","Goccia d'Argento","Velo di Vapore","Raggio d'Azzurro","Polvere di Stelle","Spuma d'Abisso","Faglia Profonda","Cuore di Brace","Alito d'Inverno"], geoEnd: ["'thar","vort","flux","pyre","mira","zeph","crag","tides","spire","rift"] },
      nani: { label: "Nani", onset: ["b","br","d","dr","f","g","gr","k","kh","kr","m","n","r","t","th","z","dw"], nucleus: ["a","o","u","i","e"], coda: ["r","l","n","m","k","g","d","rn","rk","rd","z"], maleEnd: ["in","im","or","ur","ar","uk","ok","dun","grum","rak","bold","din"], femaleEnd: ["a","da","ga","ra","dis","hild","run","in","na","tra"], surnameEnd: ["son","grim","hammer","beard","forge","stone","helm","iron","brow","shield","pick","deep"], epithets: ["Barbaferro","Forgiarune","Scudopietra","Martellodoro","del Picco Profondo","Ascia Antica","Piede di Granito","Ramefuso","Scavapietra","Barbadirame","Pugno di Bronzo","della Miniera d'Oro","Elmo di Ferro","Muro di Roccia","Incudine Ardente","Spaccamonti","Tagliarune","Occhio d'Acciaio","del Clan Martello","Barba d'Argento","Scudo di Quercia","Pietradura","del Pozzo Scuro","Martellonero","Zappa d'Oro","Boccadiroccia","Lama di Bronzo","del Clan Incudine","Schiacciapietre","Pelle di Granito","Fiamma di Forgia","Cuore di Montagna","Barbalunga","Ascia di Ferro","del Clan Scudo"], geoEnd: ["khaz","dum","grad","helm","forn","heim","stone","delve","anvil","deep","bar"] },
      draghi: { label: "Draghi / Dragonidi", onset: ["v","x","z","dr","kr","th","py","sy","ch","r","m","s","sh","k","b","gl","vr"], nucleus: ["a","e","i","o","u","ae","aa","ia","y"], coda: ["x","z","r","s","n","th",""], maleEnd: ["ax","ix","or","os","yx","azar","oth","ion","gath","rax","vor"], femaleEnd: ["a","ia","yx","ax","ira","ena","ith","ara","ess","ora","zya"], surnameEnd: ["rax","zhar","vorn","koth","thax","drax","scale","fang","wing","pyre","claw","ash"], epithets: ["Scaglia d'Ossidiana","Soffio di Zolfo","Fauci Cremisi","Signore della Cenere","Ala d'Oro","Cuore di Magma","Erede dei Cieli","Artiglio d'Acciaio","Occhio di Brace","Fiamma Antica","Ombra del Picco","Scaglia di Giada","Soffio di Gelo","Zanna d'Avorio","Corno Spezzato","Signore del Tuono","Ala di Cenere","Soffio d'Ombra","Fiamma d'Argento","Cuore d'Ossidiana","Volo Eterno","Artiglio di Fuoco","Scaglia di Bronzo","Fauci di Ferro","Occhio d'Ambra","Tempesta di Cenere","Ala Cremisi","Zanna di Cristallo","Soffio di Nebbia","Signore del Fuoco"], geoEnd: ["'rax","pyre","aerie","crag","spire","ash","fang","drak","maw","peak"] },
      fate: { label: "Fate / Fey", onset: ["f","l","n","m","p","s","t","v","w","gl","fl","syl","ae","ly","my","th"], nucleus: ["a","e","i","y","ae","ie","io","ea","oo"], coda: ["","l","n","r","s","w"], maleEnd: ["el","en","in","is","yn","il","os","wen","th","al"], femaleEnd: ["a","ie","yn","ia","ella","elle","fae","ly","na","ra","is","eth"], surnameEnd: ["dew","bloom","wing","glow","thorn","leaf","mist","bell","song","moss","spark","breeze"], epithets: ["Ala di Rugiada","Riso d'Argento","Petalo d'Ombra","Luce di Brughiera","Intrecciafati","Danza di Nebbia","Bacio di Spina","Soffio di Polline","Sogno di Muschio","Lacrima di Miele","Goccia d'Aurora","Ramo di Biancospino","Voce del Ruscello","Velo di Brina","Passo di Petalo","Ala di Seta","Occhio di Luce","Canto del Bosco","Scintilla di Notte","Foglia di Felce","Spina d'Argento","Raggio di Luna","Nido di Rovi","Bacio di Rugiada","Vento di Maggio","Riso di Stella","Ombra di Salice","Lume di Lucciola","Petalo di Rosa","Canto di Fata"], geoEnd: ["glade","grove","bloom","mist","meadow","whisp","thorn","brook","vale","weave"] },
      tiefling: { label: "Tiefling / Demoni", onset: ["m","z","x","v","k","r","n","b","d","l","s","az","mal","bel","cor","sar"], nucleus: ["a","e","i","o","u","ae","ai","ou"], coda: ["r","l","n","s","z","th","x"], maleEnd: ["ius","os","or","az","el","ion","oth","us","ar","ak","eth"], femaleEnd: ["a","ia","is","eth","ra","na","ith","yx","ora","ell","za"], surnameEnd: ["bane","vex","grim","mal","zeth","kor","ash","doom","thorn","veil","pyre","shade"], epithets: ["del Patto Infranto","Ombra di Zolfo","Sangue di Brace","Corno Spezzato","Vespero Nero","Erede della Fossa","Silenzio Cremisi","Coda di Ferro","Occhio d'Abisso","Peccato Antico","Cenere d'Inferno","Lama d'Ombra","Sussurro del Buio","Fiamma Maledetta","Cuore di Cenere","Corno d'Ossidiana","Notte Eterna","Marchio di Fuoco","Passo d'Ombra","Velo di Sangue","Voce della Fossa","Artiglio Nero","Riso d'Abisso","Scintilla d'Inferno","Sogno di Cenere","Patto d'Acciaio","Sguardo di Brace","Erede dell'Ombra","Canto di Zolfo","Lama Maledetta"], geoEnd: ["'zul","gath","pit","abyss","ash","hell","veil","pyre","fell","bane"] }
    };

    /* =====================================================================
       MOTORE FANTASCIENZA (7 razze/archetipi)
       ===================================================================== */
    const SCIFI_RACES = {
      umani_scifi: { label: "Umani (Futuristici / Coloniali)", mode: "human", onset: ["k","v","z","j","l","m","n","r","s","t","d","c","br","cr","dr","st","tr","pr"], nucleus: ["a","e","i","o","u","ae","ia","eo","io"], coda: ["","n","r","s","x","l","t"], maleEnd: ["en","on","ax","us","or","is","an","ex","ian","eo"], femaleEnd: ["a","ia","is","yn","ex","na","ra","ea","ora","el"], surnames: ["Vance","Kovacs","Mercer","Thorne","Sterling","Keller","Rostova","Chen","Vargas","Halloway","Sinclair","Orlov","Bauer","Sato","Volkov"], epithets: ["di Nuova Terra","il Pioniere","della Flotta Esterna","Pilota d'Orbita","della Colonia Alpha","Veterano di Marte","Nato nello Spazio","del Settore 7","Esploratore del Vuoto","della Stazione Omega","Comandante di Frontiera","del Ponte Stellare","Cercatore d'Asteroidi","di Cintura Esterna","il Navigatore","della Nuova Frontiera","Guardia Orbitale","di Kepler Prime","Saldatore di Scafi","del Salto Quantico","Figlio di Titano","il Cartografo","della Lega Solare","Senza Pianeta"], geoSuffix: ["Prime","Secundus","IV","VII","IX","Station","Colony","Outpost","Hub","Relay","Sector","Reach","Drift"], humanMale: ["Liam","Noah","Oliver","Elijah","Mateo","Leo","Ethan","Lucas","Milo","Arlo","Theo","Adrian","Nico","Dario","Kai","Rayan","Ilan","Soren","Tomas","Marek","Jonah","Ezra","Ari","Rafael","Samir","Enzo","Gabriel","Milan","Anton","Aiden"], humanFemale: ["Maya","Sofia","Luna","Amara","Nora","Mila","Ayla","Elena","Iris","Naomi","Zara","Leah","Aria","Freya","Ines","Yara","Amina","Livia","Talia","Noemi","Ada","Mira","Selene","Anya","Rina","Eva","Alma","Cleo","Nadia","Thea"], humanSurnames: ["Vance","Kovacs","Mercer","Thorne","Sterling","Keller","Rostova","Chen","Vargas","Halloway","Sinclair","Orlov","Bauer","Sato","Volkov","Moreau","Okafor","Petrov","Tanaka","Costa","Ibrahim","Novak","Reyes","Nakamura","Conti","Mensah","Bennett","Kaur","Silva","Haddad"] },
      insettiformi: { label: "Alieni Insettiformi", mode: "alien", onset: ["k","kr","kt","kl","ch","z","zx","sk","sh","t","tr","x","v","q"], nucleus: ["i","e","a","ii","ae","u"], coda: ["'","k","t","x","z","ch","sh"], maleEnd: ["'tik","'kex","zix","trak","klik","sith","qor","kth","zir","chit"], femaleEnd: ["'ka","'ti","zra","kix","sza","qia","txi","lka","vix"], surnameEnd: ["'tik","'zix","kex","trak","chix","qor","skit","zra","kth","klik"], epithets: ["dell'Alveare","Mandibola-Tre","Canto-di-Chitina","Sciame-Alto","Orecchio-Veloce","Ala-di-Vetro","Zampa-d'Acciaio","della Regina Nera","Sussurro-dello-Sciame","Custode-delle-Uova","Occhio-Composto","Pungiglione-Rapido","Antenna-d'Oro","del Nido Profondo","Volo-Silente","Chitina-Dura","Sciame-Cremisi","Risonanza-Alta","Taglia-Fibre","del Tunnel Sette","Voce-Unica","Artiglio-Secco","del Covo Superiore","Bava-d'Argento","Sciame-del-Vento"], geoSuffix: ["'Ktik","Hive","Cluster","Spire","Nexus","Nest","Shard"] },
      rettiliani: { label: "Alieni Rettiliani", mode: "alien", onset: ["s","ss","sz","sh","k","kr","ks","sl","sr","t","th","v","z","r"], nucleus: ["a","e","i","o","u","aa","uu"], coda: ["s","ss","k","r","z","th","x"], maleEnd: ["ass","iss","oss","ek","ar","sk","th","or","az","seth"], femaleEnd: ["assa","issa","sya","sha","kra","zra","sa","ith","ora"], surnameEnd: ["ssar","kess","vash","zoth","ssek","thar","kriss","sorn","vass","rash"], epithets: ["Sangue-Freddo","Scaglia-d'Acciaio","Cacciatore-del-Sole","Custode-dell'Uovo","Zanna-Silente","Occhio-Giallo","Coda-di-Frusta","del Deserto Rosso","Soffio-Secco","Scaglia-Nera","Artiglio-Lungo","Re-delle-Dune","Passo-d'Ombra","Lingua-Bifida","della Covata Antica","Pelle-di-Bronzo","Cacciatore-Notturno","del Bacino Caldo","Zanna-d'Osso","Sguardo-Fisso","Guardia-del-Tempio","Scaglia-Verde","della Sabbia Rossa","Dente-Affilato","Sangue-Antico"], geoSuffix: ["'Sssar","Vess","Krax","Reach","Dune","Bask","Basin"] },
      sintetici: { label: "Alieni Sintetici / IA", mode: "synthetic", epithets: ["Unità Alpha","Nodo Centrale","Protocollo Zero","Rete Primaria","Core Analitico","Logica Pura","Matrice Sette","Vettore Esterno","Sensore Profondo","Modulo Tattico","Sintesi Perfetta","Archivio Vivo","Processo Parallelo","Flusso Quantico","Kernel Prime","Terminale Delta","Interfaccia Nera","Subroutine Omega","Memoria Eterna","Algoritmo Primo"] },
      energetici: { label: "Alieni Energetici / Eterei", mode: "alien", onset: ["a","ae","e","i","o","u","ph","th","v","l","s","r","y","z"], nucleus: ["a","e","i","o","u","ae","ei","eo","io","ua"], coda: ["","s","n","l","r","h"], maleEnd: ["on","ion","ael","eos","is","ur","an","eth","ox","un"], femaleEnd: ["a","ea","ia","ae","el","is","ora","yna","eth","ura"], surnameEnd: ["flux","ion","ael","lux","eos","eth","ara","pha","or","is"], epithets: ["Onda-Cromatica","Senza-Forma","Eco-Quantico","Raggio-Puro","Sorgente","Luce-Coerente","Velo-d'Ionizzazione","Scintilla-d'Etere","Pulsazione-Alta","Frequenza-Zero","Spettro-Viola","Arco-di-Plasma","Nucleo-Solare","Riflesso-d'Onda","Campo-Unificato","Alba-Elettromagnetica","Aura-Limpida","Vortice-Fotonico","Soffio-di-Luce","Armonia-d'Onda","Senza-Peso","Eco-del-Vuoto","Plasma-Freddo","Risonanza-Pura","Bagliore-Antico"], geoSuffix: ["Pulse","Veil","Aether","Halo","Flux","Lumen","Drift"] },
      acquatici: { label: "Alieni Acquatici", mode: "alien", onset: ["l","m","n","ph","pl","gl","bl","v","w","sh","s","th","r","o"], nucleus: ["a","e","i","o","u","oa","ou","ua","io","ai"], coda: ["","l","m","n","r","sh"], maleEnd: ["on","ul","om","an","or","ish","un","ol","um","ar"], femaleEnd: ["a","ua","ia","ol","na","la","ma","ina","ora","ea"], surnameEnd: ["ul","om","ish","on","ar","ol","um","tide","reef","wave"], epithets: ["delle Fosse","Marea-Profonda","Canto-Abissale","Corrente-Fredda","Pelle-di-Perla","Pinna-d'Argento","del Reef Antico","Onda-Silente","Branchia-Larga","Goccia-d'Abisso","Scaglia-di-Corallo","del Mare Scuro","Vortice-Blu","Voce-delle-Acque","Spuma-Bianca","Cacciatore-di-Fossa","Luce-Abissale","Nube-d'Inchiostro","Corrente-Calda","Pelle-d'Alga","del Grande Atollo","Canto-di-Balena","Marea-Alta","Onde-di-Seta","Custode-del-Fondo"], geoSuffix: ["Deep","Trench","Current","Atoll","Reef","Tide","Abyss"] },
      silicei: { label: "Alieni Silicei", mode: "alien", onset: ["k","kr","g","gr","b","br","d","dr","t","tr","q","qr","r","m"], nucleus: ["a","o","u","e","i","au","oa"], coda: ["k","g","r","n","m","t","d","rk","rn"], maleEnd: ["ox","ok","or","on","um","un","ar","ak","og","ith"], femaleEnd: ["a","ok","ia","ra","ka","ga","um","or","na","ta"], surnameEnd: ["ok","ox","lith","crag","vein","rock","quar","bas","gran","core"], epithets: ["Vena-di-Quarzo","Strato-Antico","Nucleo-Fuso","Pietra-Che-Pensa","Canto-Litoide","Basalto-Nero","Cresta-di-Cristallo","Cuore-di-Magma","Geode-Profondo","Scheggia-Dura","Polvere-di-Silicio","Monolite-Grigio","Vena-d'Oro","Roccia-Viva","Peso-del-Tempo","Crosta-d'Acciaio","Riflesso-di-Mica","Dorsale-Alta","Faglia-Profonda","Sabbia-Fusa","Punta-di-Quarzo","Strato-Zero","Granito-Vivo","Pietra-Eterna","Canto-di-Roccia"], geoSuffix: ["Vein","Geode","Monolith","Basalt","Crust","Core","Shelf"] }
    };

    /* ---------- Quartieri, edifici, interni e veicoli ---------- */
    const STRUCT_LABELS = { via: "Vie", piazza: "Piazze", viale: "Viali", strada: "Strade", quartiere: "Quartieri", edificio: "Edifici", piano: "Piani", stanza: "Stanze", mobile: "Mobili", contenitore: "Contenitori", scomparto: "Scomparti", veicolo: "Veicoli" };
    const S = s => s.split("|");
    // Per ogni ambientazione: [elementi, complementi]. $ = nome proprio generato dal motore corrente.
    const STRUCTS = {
      reale: {
        quartiere: [S("Quartiere|Rione|Borgo|Contrada|Sobborgo|Distretto|Villaggio operaio|Zona"), S("$|di $|del Porto|della Stazione|dei Conciatori|del Mercato Vecchio|delle Fornaci|dei Mulini|degli Orti|della Darsena|del Duomo|delle Caserme|dei Tintori|del Lazzaretto|di Ponente|di Levante")],
        edificio: [S("Palazzo|Villa|Casa|Condominio|Albergo|Locanda|Officina|Teatro|Biblioteca|Magazzino|Scuola|Cascina|Emporio|Istituto|Caffè|Stabilimento"), S("$|$|$|del Ponte|della Meridiana|dei Tigli|del Faro|delle Tre Chiavi|del Belvedere|della Fontana|del Gelso|dell'Orologio|al Numero Sette")],
        piano: [S("Seminterrato|Piano interrato|Piano terra|Ammezzato|Primo piano|Secondo piano|Terzo piano|Quarto piano|Ultimo piano|Sottotetto|Attico|Soppalco|Cantina|Loggiato"), S("dell'ala est|dell'ala ovest|sul cortile|sulla strada|di $|del corpo centrale|della torretta|degli uffici|della servitù|di servizio|senza accesso al pubblico|in ristrutturazione|sopra la bottega|del vano scale")],
        stanza: [S("Salotto|Studio|Cucina|Camera|Sala|Ripostiglio|Biblioteca|Laboratorio|Archivio|Dispensa|Lavanderia|Anticamera|Corridoio|Veranda|Stanzino"), S("di $|di $|degli ospiti|sul cortile|delle carte|del camino|dei ritratti|in fondo al corridoio|con la porta verde|delle riunioni|del pianoforte|senza finestre|della servitù|degli attrezzi|dalle persiane chiuse")],
        mobile: [S("Armadio|Scrivania|Credenza|Cassettiera|Libreria|Comò|Secrétaire|Schedario|Banco da lavoro|Vetrina|Cassapanca|Comodino|Madia|Toeletta|Scaffale"), S("di $|di $|in noce|in ciliegio|con le ante a vetri|dello studio|dell'ingresso|a serrandina|con la gamba riparata|in ferro verniciato|del nonno|senza chiavi|accanto alla finestra|da un'asta giudiziaria|della sala")],
        contenitore: [S("Cofanetto|Baule|Scatola|Cassetta|Valigia|Borsa|Barattolo|Faldone|Astuccio|Cesto|Cassa|Busta|Portagioie|Tubo portadisegni"), S("di $|di $|di latta|di cuoio|in legno intarsiato|da viaggio|dei bottoni|delle lettere|con il lucchetto|legato con lo spago|senza etichetta|delle fotografie|da biscotti|con le iniziali")],
        scomparto: [S("Primo cassetto|Secondo cassetto|Ultimo cassetto|Ripiano alto|Ripiano basso|Doppiofondo|Tasca interna|Vano laterale|Anta sinistra|Anta destra|Cassetto segreto|Sportello|Divisorio centrale|Fessura posteriore"), S("di $|sotto chiave|a destra|a sinistra|dietro il pannello|sotto la fodera|delle ricevute|con la serratura rotta|con fodera di velluto|con l'etichetta «$»|che si inceppa|di cui nessuno si ricorda|delle chiavi|in basso")],
        veicolo: [S("Automobile|Furgone|Corriera|Treno|Nave|Peschereccio|Carrozza|Carro|Motocicletta|Battello|Aereo|Dirigibile|Tram|Bicicletta|Chiatta"), S("«$»|di $|di $|«Aurora»|«Libeccio»|«Speranza»|«Rondine»|«Stella del Nord»|del servizio postale|della linea 7|per la costa|color verde bottiglia|della ditta $|con il fanale rotto|di seconda mano")]
      },
      fantasy: {
        via: [S("Via|Vicolo|Calle|Salita|Passaggio"), S("di $|dei Fabbri|delle Lanterne|dei Cordai|del Pozzo Antico|delle Sette Scale|degli Speziali|del Corvo|dei Sussurri|della Porta Murata|dei Tintori|delle Campane|del Gatto Nero|dei Mercanti")],
        piazza: [S("Piazza|Spiazzo|Corte|Largo"), S("di $|$|del Mercato|della Gogna|delle Tre Fontane|del Re Caduto|dei Giuramenti|del Vecchio Salice|della Meridiana|dei Cantastorie|del Drago|della Fiamma|dell'Alba|delle Gilde")],
        viale: [S("Viale|Corso|Passeggiata|Via Maestra"), S("di $|$|dei Re|delle Statue|dei Tigli d'Argento|dei Trionfi|delle Mille Candele|degli Eroi|della Regina|dei Vessilli|dei Cipressi|del Tempio|degli Antenati|della Vittoria")],
        strada: [S("Strada|Via|Sentiero|Pista|Mulattiera"), S("di $|per $|dei Pellegrini|del Sale|delle Carovane|dei Contrabbandieri|del Passo Alto|dei Morti|delle Paludi|del Guado|dei Re Antichi|del Ferro|delle Nebbie|dei Lupi")],
        quartiere: [S("Quartiere|Rione|Borgo|Cerchia|Contrada|Bassofondo|Recinto|Terrazza"), S("di $|$|dei Fabbri|delle Lanterne|dei Cordai|del Pozzo Antico|delle Sette Scale|degli Alchimisti|del Mercato Notturno|sotto le Mura|della Porta Murata|dei Conciapelli|delle Campane|degli Esuli|del Tempio Caduto")],
        edificio: [S("Torre|Rocca|Taverna|Locanda|Santuario|Fucina|Magione|Archivio|Granaio|Mausoleo|Accademia|Corte|Bastione|Cappella|Casa della gilda"), S("di $|di $|$|del Corvo|delle Tre Lune|del Drago Dormiente|della Fiamma Fredda|dei Giuramenti|del Vecchio Salice|delle Mille Candele|del Re senza Volto|della Soglia|dell'Ultimo Passo|della Chiave d'Osso")],
        piano: [S("Cripta|Sotterraneo|Pianterreno|Primo livello|Secondo livello|Terzo livello|Mezzanino|Solaio|Sommità|Galleria|Ballatoio|Cisterna|Segreta|Loggia"), S("di $|di $|sotto il salone|della torre nord|dei novizi|delle guardie|oltre la porta sigillata|con l'acqua alle caviglie|delle stelle|del custode|a ingresso proibito|senza scale|delle armi|dei corvi")],
        stanza: [S("Sala|Camera|Studio|Armeria|Scriptorium|Dispensa|Cella|Santuario|Laboratorio|Tesoreria|Anticamera|Biblioteca|Cucina|Alcova"), S("di $|di $|degli arazzi|del braciere|delle mappe|dei sigilli|delle ampolle|del trono vuoto|senza specchi|delle udienze|del sognatore|dietro l'affresco|dei mille nomi|con la porta di ferro")],
        mobile: [S("Scrigno da parete|Leggio|Scranno|Tavolo rituale|Scaffale|Cassapanca|Armadio|Rastrelliera|Altare portatile|Telaio|Specchiera|Trono|Banco d'alchimia|Stipo"), S("di $|di $|in quercia nera|in osso intagliato|con i piedi a zampa di grifone|delle rune|dello scriba|con la catena al muro|sotto un drappo|della veggente|con i segni del fuoco|che scricchiola da solo|del primo maestro|in bronzo")],
        contenitore: [S("Scrigno|Forziere|Bisaccia|Ampolla|Urna|Reliquiario|Sacchetto|Astuccio per pergamene|Cassa|Otre|Faretra|Cofanetto|Vaso|Gerla"), S("di $|di $|con tre serrature|in pelle di viverna|con sigillo di cera|delle ceneri|delle monete antiche|senza fondo apparente|con rune consunte|del messaggero|in ferro nero|che sa di salmastro|in un involto di tela|dell'eremita")],
        scomparto: [S("Cassetto|Doppiofondo|Tasca cucita|Nicchia|Scomparto segreto|Vano|Fodera|Ripiano|Sportello|Incavo|Falsa base|Guaina interna"), S("di $|di $|dietro la runa|sotto il velluto|sotto sigillo|che si apre a una parola|delle lettere|del veleno|con fodera di piombo|a scatto|che i ladri ignorano|a sinistra|nel coperchio|con l'ago avvelenato")],
        veicolo: [S("Carro|Carrozza|Galea|Chiatta|Veliero|Slitta|Drakkar|Aeronave|Carovana|Zattera|Portantina|Caracca"), S("«$»|di $|di $|«Grifone»|«Alba Pallida»|«Sirena»|«Corvo di Mare»|dei mercanti|dei pellegrini|senza insegne|della gilda|dalle vele nere|del re|dei saltimbanchi")]
      },
      scifi: {
        via: [S("Corridoio|Passaggio|Camminamento|Via"), S("$|di $|A|B-7|dei Coloni|delle Serre|di Servizio|dei Docks|degli Ingegneri|della Prua|dei Reattori|Idroponico|della Quarantena|delle Antenne")],
        piazza: [S("Piazza|Atrio|Plaza|Nodo"), S("$|di $|Centrale|dei Fondatori|Kepler|Tycho|delle Partenze|Meridiana|dell'Equipaggio|del Mercato|Orizzonte|dei Pionieri|Helix|Sigma-4")],
        viale: [S("Viale|Boulevard|Galleria|Arteria"), S("$|dei Fondatori|Orbitale|delle Cupole|Aurora|Vesper|Lagrange|dei Pionieri|Centrale|delle Stelle|Meridiano|della Compagnia|Calypso|Arcadia")],
        strada: [S("Strada|Rotta|Pista|Via di transito"), S("$|per $|1|7|-12|dei Minatori|del Cratere|Polare|dei Convogli|di Superficie|delle Dune|per la base|del Ghiaccio|dei Relitti")],
        quartiere: [S("Settore|Anello|Distretto|Modulo abitativo|Livello|Blocco|Arcologia|Zona franca"), S("$|di $|dei Docks|delle Serre|Manutenzione|Idroponico|dei Coloni|di Quarantena|Centrale|delle Antenne|dei Reattori|Inferiore|dell'Equipaggio|dei Rifugiati")],
        edificio: [S("Torre|Hub|Laboratorio|Cupola|Deposito|Terminal|Clinica|Osservatorio|Mensa|Centrale|Archivio|Hangar|Complesso"), S("$|$|di $|Helix|Meridiana|Orizzonte|Kepler|a gravità ridotta|delle Comunicazioni|di Riciclo|Ovest|Sigma-4|della Compagnia")],
        piano: [S("Ponte|Livello|Sottoponte|Intercapedine|Galleria tecnica|Anello interno|Anello esterno|Piattaforma|Stiva"), S("1|2|3|7|12|-1|-4|di $|di servizio|a pressione controllata|a gravità zero|dell'equipaggio|ad accesso riservato|con i portelli chiusi|motori")],
        stanza: [S("Cabina|Plancia|Sala|Infermeria|Camera stagna|Alloggio|Cambusa|Laboratorio|Archivio dati|Sala server|Officina|Capsula|Mensa"), S("di $|di $|A-12|C-07|di decontaminazione|del capitano|del criosonno|di controllo|senza oblò|delle comunicazioni|di prua|di poppa|ad accesso interdetto|d'emergenza")],
        mobile: [S("Armadietto|Consolle|Cuccetta|Banco analisi|Rastrelliera|Scaffale magnetico|Tavolo ripiegabile|Poltrona di comando|Terminale|Teca sterile|Distributore"), S("di $|di $|B-3|a chiusura biometrica|con i bulloni al ponte|di turno|fuori uso|del medico di bordo|a scomparsa|con lo schermo incrinato|sotto vuoto|della plancia")],
        contenitore: [S("Cassa|Container|Capsula|Valigetta|Cilindro|Criocontenitore|Modulo|Sacca|Bombola|Cartuccia dati|Contenitore schermato"), S("di $|di $|con i sigilli doganali|X-19|a tenuta stagna|per campioni|senza manifesto di carico|con impronta termica|d'emergenza|della Compagnia|a rischio biologico|dal relitto")],
        scomparto: [S("Vano|Alloggiamento|Doppiofondo|Cassetto pressurizzato|Pannello|Slot|Nicchia|Intercapedine|Tasca sigillata|Cella"), S("di $|di $|A|B|con schermatura|dietro la paratia|sotto la griglia|per le batterie|a codice|fuori registro|del kit medico|in coda|a temperatura controllata|di riserva")],
        veicolo: [S("Navetta|Cargo|Incrociatore|Rover|Capsula|Sonda|Rimorchiatore|Aliscafo orbitale|Fregata|Speeder|Cingolato|Nave generazionale"), S("«$»|«$»|di $|«Vesper»|«Calypso»|«Lunga Attesa»|«Punto Fermo»|KX-7|della Compagnia|da ricognizione|di salvataggio|senza trasponder|classe Tycho|da carico")]
      }
    };

    // Nome proprio prodotto dal motore corrente (cognome per nomi reali e verosimili).
    function properName() {
      if (state.category === "reali") return pick(REAL_DB[state.language].surnames);
      const saved = [state.type, state.includeSurname, state.includeEpithet];
      state.type = Math.random() < 0.5 ? "maschile" : "femminile";
      state.includeSurname = state.category === "sounding";
      state.includeEpithet = false;
      try {
        const name = generateOne();
        return state.category === "sounding" ? name.slice(name.indexOf(" ") + 1) : name;
      } finally { [state.type, state.includeSurname, state.includeEpithet] = saved; }
    }
    function generateStructure(kind) {
      if (STREET_KINDS.includes(kind) && state.category !== "fantasy" && state.category !== "scifi") return streetName(state.language, kind);
      const set = STRUCTS[state.category === "fantasy" || state.category === "scifi" ? state.category : "reale"];
      const [heads, tails] = set[kind];
      const tail = pick(tails);
      return `${pick(heads)} ${tail.includes("$") ? tail.replace("$", () => properName()) : tail}`;
    }

    /* ---------- Toponimi: forma nella lingua d'origine e traduzione italiana ---------- */
    // Voci: "nome=Italiano" (il generico nativo si aggiunge a fiumi, laghi, monti, foreste, isole),
    // "!nome=Italiano" (il nome contiene già il generico), "nome=forma nativa=Italiano".
    const GEO_CATS = ["fiume", "lago", "montagna", "foresta", "isola"];
    const IT_GENERIC = ["Fiume $", "Lago $", "Monte $", "Foresta di $", "Isola di $"];
    const TOPO = {
      fr: { f: "Rivière $|Lac $|Mont $|Forêt de $|Île $",
        lago: "!Lac d'Annecy=Lago d'Annecy|!Lac du Bourget=Lago del Bourget|!Lac Léman=Lago Léman|!Lac de Serre-Ponçon=Lago de Serre-Ponçon|!Lac de Sainte-Croix=Lago de Sainte-Croix|!Lac de Gérardmer=Lago de Gérardmer|!Étang de Thau=Stagno de Thau|!Lac d'Aiguebelette=Lago d'Aiguebelette", montagna: "!Mont Blanc=Monte Blanc|!Barre des Écrins=Monte Barre des Écrins|!Vignemale=Monte Vignemale|!Pic du Midi=Picco du Midi|!Puy de Dôme=Monte Puy de Dôme|!Mont Ventoux=Monte Ventoux|!Grand Ballon=Monte Grand Ballon|!Puy de Sancy=Monte Puy de Sancy|!Mont Aiguille=Monte Aiguille", foresta: "!Forêt de Fontainebleau=Foresta de Fontainebleau|!Forêt de Brocéliande=Foresta de Brocéliande|!Forêt de Rambouillet=Foresta de Rambouillet|!Forêt de Compiègne=Foresta de Compiègne|!Forêt d'Orléans=Foresta d'Orléans|!Bois de Boulogne=Bosco de Boulogne|!Forêt de Tronçais=Foresta de Tronçais", isola: "!Corse=Isola di Corse|!Île de Ré=Isola de Ré|!Île d'Oléron=Isola d'Oléron|!Île de Bréhat=Isola de Bréhat|!Île d'Yeu=Isola d'Yeu",
        citta: "Paris=Parigi|Marseille=Marsiglia|Lyon=Lione|Toulouse=Tolosa|Nice=Nizza|Strasbourg=Strasburgo|Lille=Lilla",
        cittadina: "Avignon=Avignone|Aix-en-Provence=Aix in Provenza",
        
        
        
        
        regione: "Bretagne=Bretagna|Normandie=Normandia|Provence=Provenza|Aquitaine=Aquitania|Bourgogne=Borgogna|Alsace=Alsazia|Lorraine=Lorena|Auvergne=Alvernia|Savoie=Savoia|Champagne=Sciampagna|Touraine=Turenna|Périgord=Perigord"
        },
      en: { f: "River $|Lake $|Mount $|$ Forest|$ Island",
        lago: "!Loch Ness=Lago Ness|!Loch Lomond=Lago Lomond|!Lake Superior=Lago Superior|!Lake Michigan=Lago Michigan|!Lake Huron=Lago Huron|!Lake Erie=Lago Erie|!Lake Ontario=Lago Ontario|!Lake Tahoe=Lago Tahoe|!Crater Lake=Lago Crater", montagna: "!Ben Nevis=Monte Nevis|!Scafell Pike=Picco Scafell|!Snowdon=Monte Snowdon|!Mount Rainier=Monte Rainier|!Mount Hood=Monte Hood|!Pikes Peak=Picco Pikes|!Mount Whitney=Monte Whitney|!Mount Shasta=Monte Shasta|!Grand Teton=Monte Grand Teton", foresta: "!Sherwood Forest=Foresta di Sherwood|!New Forest=Foresta New|!Epping Forest=Foresta di Epping|!Forest of Dean=Foresta di Dean|!Redwood Forest=Foresta Redwood|!Olympic National Forest=Foresta nazionale Olympic|!Tongass National Forest=Foresta nazionale Tongass|!Coconino National Forest=Foresta nazionale Coconino", isola: "!Isle of Wight=Isola di Wight|!Isle of Skye=Isola di Skye|!Isle of Man=Isola di Man|Orkney=!Orkney Islands=Isole Orkney|Shetland=!Shetland Islands=Isole Shetland",
        citta: "London=Londra|Edinburgh=Edimburgo|New York=Nuova York",
        
        
        
        
        regione: "Cornwall=Cornovaglia|Highlands=Terre Alte|New England=Nuova Inghilterra|Appalachia=Regione degli Appalachi|!Lake District=Distretto dei Laghi"
        },
      de: { f: "Fluss $|$see|Berg $|$ Wald|Insel $",
        lago: "!Bodensee=Lago Bodensee|!Chiemsee=Lago Chiemsee|!Starnberger See=Lago Starnberger See|Müritz=Lago Müritz|!Königssee=Lago Königssee|!Tegernsee=Lago Tegernsee|!Ammersee=Lago Ammersee|!Schliersee=Lago Schliersee|!Titisee=Lago Titisee|!Eibsee=Lago Eibsee|!Schweriner See=Lago Schweriner See", montagna: "!Zugspitze=Monte Zugspitze|!Watzmann=Monte Watzmann|!Brocken=Monte Brocken|!Feldberg=Monte Feldberg|!Nebelhorn=Monte Nebelhorn|!Großer Arber=Monte Großer Arber|!Fichtelberg=Monte Fichtelberg|!Kahlenberg=Monte Kahlenberg|!Wendelstein=Monte Wendelstein|!Höllentalspitze=Monte Höllentalspitze", foresta: "!Schwarzwald=Foresta Schwarzwald|!Bayerischer Wald=Foresta Bayerischer Wald|!Thüringer Wald=Foresta Thüringer Wald|!Spreewald=Foresta Spreewald|!Teutoburger Wald=Foresta Teutoburger Wald|!Pfälzerwald=Foresta Pfälzerwald|!Odenwald=Foresta Odenwald|!Harz=Foresta Harz|!Westerwald=Foresta Westerwald",
        citta: "Berlin=Berlino|Hamburg=Amburgo|München=Monaco di Baviera|Köln=Colonia|Frankfurt=Francoforte|Stuttgart=Stoccarda|Leipzig=Lipsia|Bremen=Brema|Dresden=Dresda|Nürnberg=Norimberga",
        cittadina: "Freiburg=Friburgo|Lübeck=Lubecca|Tübingen=Tubinga|Bamberg=Bamberga|Regensburg=Ratisbona|Konstanz=Costanza|Passau=Passavia|Göttingen=Gottinga",
        
        
        
        
        regione: "Bayern=Baviera|Sachsen=Sassonia|Hessen=Assia|Schwaben=Svevia|Franken=Franconia|Pfalz=Palatinato|Westfalen=Vestfalia|Thüringen=Turingia|Brandenburg=Brandeburgo"
        },
      es: { f: "Río $|Lago $|Monte $|Bosque de $|Isla de $",
        lago: "!Lago de Sanabria=Lago de Sanabria|!Lago de Banyoles=Lago de Banyoles|!Lagunas de Ruidera=Lagune de Ruidera|!Lago Enol=Lago Enol|!Lago Ercina=Lago Ercina|!Laguna Negra=Laguna Negra|!Albufera=Laguna Albufera|!Mar Menor=Mare Menor|!Lago de Carucedo=Lago de Carucedo", montagna: "!Monte Perdido=Monte Perdido|!Peña Vieja=Monte Peña Vieja|!Torre Cerredo=Monte Torre Cerredo|!Pica d'Estats=Picco d'Estats|!Puig Major=Monte Puig Major", foresta: "!Selva de Irati=Selva de Irati|!Bosque de Muniellos=Bosco de Muniellos|!Parque de Ordesa=Parco de Ordesa|!Hayedo de Montejo=Faggeta de Montejo|!Fragas do Eume=Boschi do Eume|!Pinar de Valsaín=Pineta de Valsaín|!Bosque de Oma=Bosco de Oma", isola: "!Gran Canaria=Isola di Gran Canaria|!La Palma=Isola di La Palma|!La Gomera=Isola di La Gomera|!El Hierro=Isola di El Hierro",
        citta: "Barcelona=Barcellona|Sevilla=Siviglia|Zaragoza=Saragozza|Córdoba=Cordova",
        
        
        
        
        regione: "Andalucía=Andalusia|Cataluña=Catalogna|Galicia=Galizia|Aragón=Aragona|Navarra=Navarra|Castilla=Castiglia|Extremadura=Estremadura"
        },
      pt: { f: "Rio $|Lago $|Monte $|Floresta de $|Ilha $",
        lago: "!Lagoa das Sete Cidades=Laguna das Sete Cidades|!Lagoa do Fogo=Laguna do Fogo|!Lagoa das Furnas=Laguna das Furnas|!Barragem do Alqueva=Bacino do Alqueva|!Lagoa de Óbidos=Laguna de Óbidos|!Pateira de Fermentelos=Stagno de Fermentelos|!Lagoa Comprida=Laguna Comprida", montagna: "!Montanha do Pico=Monte do Pico|!Serra da Estrela=Sierra da Estrela|!Pico Ruivo=Picco Ruivo|!Pico das Torres=Picco das Torres|!Serra do Gerês=Sierra do Gerês|!Serra do Marão=Sierra do Marão|!Serra de Sintra=Sierra de Sintra|!Serra de Monchique=Sierra de Monchique", foresta: "!Mata Nacional do Buçaco=Bosco nazionale do Buçaco|!Floresta Laurissilva=Foresta Laurissilva|!Mata da Albergaria=Bosco da Albergaria|!Pinhal de Leiria=Pineta de Leiria|!Tapada de Mafra=Riserva de Mafra|!Parque de Monsanto=Parco de Monsanto|!Mata de Sintra=Bosco de Sintra",
        citta: "Lisboa=Lisbona",
        cittadina: "Bragança=Braganza",
        
        
        
        
        regione: "Trás-os-Montes=Oltre i Monti|Açores=Azzorre"
        },
      zh: { f: "$ He|$ Hu|$ Shan|$ Senlin|$ Dao",
        fiume: "Yangtze=Chang Jiang=Fiume Chang|!Huanghe=Fiume Huanghe|!Zhujiang=Fiume Zhujiang|Mekong=Lancang Jiang=Fiume Lancang|!Huaihe=Fiume Huaihe|!Haihe=Fiume Haihe|!Liaohe=Fiume Liaohe|!Minjiang=Fiume Minjiang|!Xiangjiang=Fiume Xiangjiang|Heilong=Heilong Jiang=Fiume Heilong|Songhua=Songhua Jiang=Fiume Songhua|Qiantang=Qiantang Jiang=Fiume Qiantang", lago: "!Poyang=Poyang Hu=Lago Poyang|!Taihu=Lago Taihu|!Chaohu=Lago Chaohu|!Erhai=Lago Erhai|!Dianchi=Lago Dianchi|!Tianchi=Lago Tianchi|!Xihu=Lago Xihu", montagna: "!Huangshan=Monte Huangshan|!Taishan=Monte Taishan|!Huashan=Monte Huashan|!Hengshan=Monte Hengshan|!Emeishan=Monte Emeishan|!Wudangshan=Monte Wudangshan|!Lushan=Monte Lushan|!Tianshan=Monti Tianshan|!Chomolungma=Monte Chomolungma", isola: "!Hainan=Isola di Hainan",
        citta: "Beijing=Pechino|Guangzhou=Canton|Nanjing=Nanchino|Tianjin=Tientsin",
        
        
        
        regione: ""
        },
      ja: { f: "$-gawa|$-ko|$-san|$ no Mori|$-jima",
        montagna: "!Kitadake=Monte Kitadake|!Okuhotaka=Monte Okuhotaka|!Ainodake=Monte Ainodake|!Yarigatake=Monte Yarigatake|Ontake=!Ontake-san=Monte Ontake|!Hakusan=Monte Hakusan|!Tateyama=Monte Tateyama|!Daisetsu=Daisetsu-zan=Monti Daisetsu", isola: "!Honshu=Isola di Honshu|!Hokkaido=Isola di Hokkaido|!Kyushu=Isola di Kyushu|!Shikoku=Isola di Shikoku|!Yakushima=Isola di Yakushima|!Tsushima=Isola di Tsushima|!Oshima=Izu Oshima=Isola Izu Oshima",
        citta: "Tokyo=Tokyo"
        
        
        
        
        },
      ar: { f: "Nahr $|Buhayrat $|Jabal $|Ghabat $|Jazirat $",
        fiume: "Nil=Nahr an-Nil=Fiume an-Nil|Furat=Nahr al-Furat=Fiume al-Furat|Orontes=Nahr al-Asi=Fiume al-Asi|!Shatt al-Arab=Fiume Shatt al-Arab", montagna: "!Qurnat as-Sawda=Monte Qurnat as-Sawda|!Jabal Shams=Monte Shams|!Jabal al-Akhdar=Monte al-Akhdar|!Jabal Katrina=Monte Katrina", foresta: "!Arz al-Rab=Foresta Arz al-Rab",
        citta: "Cairo=Al-Qahira=Il Cairo|Baghdad=Baghdad=Bagdad|Riyadh=Ar-Riyad=Riad|Jeddah=Jidda=Gedda|Damascus=Dimashq=Damasco|Beirut=Bayrut=Beirut|Casablanca=Ad-Dar al-Bayda=Casablanca|Marrakech=Marrakush=Marrakech|Tunis=Tunis=Tunisi|Algiers=Al-Jaza'ir=Algeri|Muscat=Masqat=Mascate|Doha=Ad-Dawha=Doha",
        cittadina: "Fes=Fas=Fez|Luxor=Al-Uqsur=Luxor|Byblos=Jubayl=Biblo|Sidon=Sayda=Sidone",
        
        
        
        
        regione: "Maghreb=Magreb|Nubia=Nubia|Sinai=Sinai"
        },
      tr: { f: "$ Nehri|$ Gölü|$ Dağı|$ Ormanı|$ Adası",
        montagna: "!Hasan Dağı=Monte Hasan|Toros=Toros Dağları=Monti Toros",
        citta: "Istanbul=Istanbul|Izmir=Smirne|Antalya=Adalia|Trabzon=Trebisonda",
        
        
        
        
        regione: "Anadolu=Anatolia|Kapadokya=Cappadocia|Trakya=Tracia|Ege=Egeo|Karadeniz=Mar Nero|Akdeniz=Mediterraneo|Likya=Licia|Karya=Caria|Frigya=Frigia|İonya=Ionia|Pamfilya=Panfilia"
        },
      sw: { f: "Mto $|Ziwa $|Mlima $|Msitu wa $|Kisiwa cha $",
        
        
        regione: "Kilimanjaro=Kilimangiaro|Pwani=Costa"
        },
      he: { f: "Nahal $|Agam $|Har $|Yaar $|I $",
        fiume: "Yarden=Nehar HaYarden=Fiume Yarden", lago: "Kinneret=Yam Kinneret=Lago Kinneret|!Yam HaMelach=Mare HaMelach", isola: "!Mifratz Haifa=Baia di Haifa|!Mifratz Eilat=Golfo di Eilat|!Mifratz Atlit=Baia di Atlit|!Mifratz Dor=Baia di Dor|!Iyei Dor=Isolotti di Dor|!Iyei Rosh HaNikra=Isolotti di Rosh HaNikra|!Iyei Akhziv=Isolotti di Akhziv",
        citta: "Yerushalayim=Gerusalemme|Haifa=Haifa|Tiberias=Tiberiade|Safed=Zefat|Acre=Akko=San Giovanni d'Acri",
        cittadina: "Nazareth=Natzrat=Nazaret",
        
        
        
        
        regione: "Galil=Galilea|Yehuda=Giudea|Shomron=Samaria|Golan=Golan|Carmel=Carmelo"
        },
      ko: { f: "$-gang|$-ho|$-san|$ Sup|$-do",
        montagna: "!Hallasan=Monte Hallasan|!Jirisan=Monte Jirisan|!Seoraksan=Monte Seoraksan|!Bukhansan=Monte Bukhansan|!Odaesan=Monte Odaesan|!Songnisan=Monte Songnisan|!Taebaeksan=Monte Taebaeksan|!Deogyusan=Monte Deogyusan|!Sobaeksan=Monte Sobaeksan|!Naejangsan=Monte Naejangsan|!Namsan=Monte Namsan|!Biseulsan=Monte Biseulsan", isola: "!Udo=Isola di Udo|!Ulleungdo=Isola di Ulleungdo|!Dokdo=Isola di Dokdo|!Geojedo=Isola di Geojedo|!Namhaedo=Isola di Namhaedo|!Ganghwado=Isola di Ganghwado|!Jindo=Isola di Jindo|!Wando=Isola di Wando",
        citta: "Seoul=Seul"
        
        
        },
      ru: { f: "Reka $|Ozero $|Gora $|Les $|Ostrov $",
        foresta: "Taiga=!Tayga=Foresta Tayga|Altay=Altayskiy Les=Foresta Altayskiy|Bryansk=Bryanskiy Les=Foresta Bryanskiy", isola: "!Solovki=Isole Solovki|Wrangel=Ostrov Vrangelya=Isola Vrangelya",
        citta: "Moskva=Mosca|Sankt-Peterburg=San Pietroburgo|Yekaterinburg=Ekaterinburg|Nizhny Novgorod=Nižnij Novgorod",
        cittadina: "!Veliky Novgorod=Novgorod la Grande",
        
        
        
        
        regione: "Siberia=Sibir=Siberia|Ural=Urali|Karelia=Kareliya=Carelia|Yakutia=Yakutiya=Jacuzia|Tatarstan=Tatarstan|Buryatia=Buryatiya=Buriazia"
        },
      pl: { f: "Rzeka $|Jezioro $|Góra $|Puszcza $|Wyspa $",
        lago: "!Morskie Oko=Lago Morskie Oko", montagna: "!Babia Góra=Monte Babia", foresta: "!Puszcza Białowieska=Foresta Białowieska|!Puszcza Kampinoska=Foresta Kampinoska|!Bory Tucholskie=Foresta Tucholskie|!Puszcza Augustowska=Foresta Augustowska|!Puszcza Notecka=Foresta Notecka|!Puszcza Piska=Foresta Piska|!Puszcza Solska=Foresta Solska|!Puszcza Knyszyńska=Foresta Knyszyńska|!Puszcza Romincka=Foresta Romincka", isola: "!Wyspa Sobieszewska=Isola Sobieszewska|!Zatoka Gdańska=Baia Gdańska|!Zatoka Pucka=Baia Pucka|!Zatoka Pomorska=Baia Pomorska",
        citta: "Warszawa=Varsavia|Kraków=Cracovia|Wrocław=Breslavia|Gdańsk=Danzica|Szczecin=Stettino|Lublin=Lublino",
        cittadina: "Malbork=Marienburg|Opole=Opole",
        
        
        
        
        regione: "Mazowsze=Masovia|Małopolska=Piccola Polonia|Wielkopolska=Grande Polonia|Śląsk=Slesia|Pomorze=Pomerania|Mazury=Masuria|Podlasie=Podlachia|Kujawy=Cuiavia|Kaszuby=Casciubia|Warmia=Varmia"
        },
      no: { f: "Elva $|Innsj\u00f8en $|Fjellet $|Skogen $|\u00d8ya $", fiume: "!Glomma=Fiume Glomma|!Lågen=Fiume Lågen|!Drammenselva=Fiume Drammenselva|!Otra=Fiume Otra|!Tana=Fiume Tana|!Namsen=Fiume Namsen|!Gaula=Fiume Gaula|!Driva=Fiume Driva|!Rauma=Fiume Rauma|!Altaelva=Fiume Altaelva|!Orkla=Fiume Orkla|!Begna=Fiume Begna", lago: "!Mjøsa=Lago Mjøsa|!Femunden=Lago Femunden|!Røssvatnet=Lago Røssvatnet|!Randsfjorden=Lago Randsfjorden|!Tyrifjorden=Lago Tyrifjorden|!Snåsavatnet=Lago Snåsavatnet|!Bygdin=Lago Bygdin|!Gjende=Lago Gjende|!Limingen=Lago Limingen|!Hornindalsvatnet=Lago Hornindalsvatnet", montagna: "!Galdhøpiggen=Monte Galdhøpiggen|!Glittertind=Monte Glittertind|!Snøhetta=Monte Snøhetta|!Besseggen=Cresta Besseggen|!Preikestolen=Rupe Preikestolen|!Trolltunga=Rupe Trolltunga|!Romsdalshorn=Monte Romsdalshorn|!Stetind=Monte Stetind|!Gaustatoppen=Monte Gaustatoppen|!Hårteigen=Monte Hårteigen", foresta: "!Nordmarka=Foresta Nordmarka|!Oslomarka=Foresta Oslomarka|!Finnskogen=Foresta Finnskogen|!Femundsmarka=Foresta Femundsmarka|!Østmarka=Foresta Østmarka|!Vestmarka=Foresta Vestmarka|!Trillemarka=Foresta Trillemarka|!Dividalen=Foresta Dividalen", isola: "!Senja=Isola di Senja|!Hvaler=Isola di Hvaler|!Vega=Isola di Vega|!Hitra=Isola di Hitra|!Frøya=Isola di Frøya|!Karmøy=Isola di Karmøy|!Stord=Isola di Stord|!Andøya=Isola di Andøya|!Kvaløya=Isola di Kvaløya|!Sørøya=Isola di Sørøya|!Magerøya=Isola di Magerøya|!Jomfruland=Isola di Jomfruland" },
      non: { f: "$\u00e1|$vatn|$fjall|$sk\u00f3gr|$ey", fiume: "!Gautelfr=Fiume Göta|!Raumelfr=Fiume Glomma|!Þjórsá=Fiume Þjórsá|!Hvítá=Fiume Hvítá|!Ölfusá=Fiume Ölfusá|!Nið=Fiume Nið|!Laxá=Fiume Laxá|!Markarfljót=Fiume Markarfljót|!Lagarfljót=Fiume Lagarfljót|!Norðrá=Fiume Norðrá", lago: "!Mjörs=Lago Mjøsa|!Vænir=Lago Vänern|!Vættir=Lago Vättern|!Lögrinn=Lago Mälaren|!Þingvallavatn=Lago Þingvallavatn|!Mývatn=Lago Mývatn|!Hópsvatn=Lago Hópsvatn|!Apavatn=Lago Apavatn|!Skorradalsvatn=Lago Skorradalsvatn|!Sognsær=Lago Sognsær", montagna: "!Dofrafjall=Monte Dofrafjall|!Hekla=Monte Hekla|!Esja=Monte Esja|!Snæfell=Monte Snæfell|!Kjölr=Monte Kjölr|!Skjaldbreiðr=Monte Skjaldbreiðr|!Herðubreið=Monte Herðubreið|!Eiríksjökull=Monte Eiríksjökull|!Ármannsfell=Monte Ármannsfell|!Lómagnúpr=Monte Lómagnúpr", foresta: "!Myrkviðr=Foresta Myrkviðr|!Eiðaskógr=Foresta Eiðaskógr|!Kolmörk=Foresta Kolmörk|!Tíviðr=Foresta Tíviðr|!Raumaskógr=Foresta Raumaskógr|!Þelamörk=Foresta Þelamörk|!Hallormsskógr=Foresta Hallormsskógr|!Vaglaskógr=Foresta Vaglaskógr", isola: "!Ísland=Islanda|!Grœnland=Groenlandia|!Orkneyjar=Isole Orcadi|!Hjaltland=Isole Shetland|!Færeyjar=Isole Fær Øer|!Suðreyjar=Isole Ebridi|!Mön=Isola di Man|!Gotland=Isola di Gotland|!Borgundarholmr=Isola di Bornholm|!Selund=Selandia|!Fjón=Fionia|!Drangey=Isola di Drangey", citta: "Niðaróss=Trondheim|Björgvin=Bergen|Túnsberg=Tønsberg|Uppsalir=Uppsala|Hróiskelda=Roskilde|Heiðabýr=Hedeby|Sigtúnir=Sigtuna|Lundr=Lund|Ósló=Oslo|Jórvík=York|Dyflinn=Dublino", cittadina: "Skíringssalr=Skiringssal|Hlaðir=Lade|Konungahella=Kungälv|Vébjörg=Viborg|Ripar=Ribe|Árós=Aarhus|Skarar=Skara", regione: "Svíþjóð=Svezia|Jótland=Jutland|Skáney=Scania|Víkin=Viken|Gautland=Götaland" },
      ga: { f: "Abhainn $|Loch $|Sliabh $|Coill $|Oile\u00e1n $", lago: "!Lough Neagh=Lago Neagh|!Lough Corrib=Lago Corrib|!Lough Derg=Lago Derg|!Lough Ree=Lago Ree|!Lough Erne=Lago Erne|!Lough Mask=Lago Mask|!Lough Gill=Lago Gill|!Lough Conn=Lago Conn|!Lough Allen=Lago Allen|!Lough Sheelin=Lago Sheelin|!Lough Melvin=Lago Melvin|!Lough Leane=Lago Leane", montagna: "!Carrauntoohil=Monte Carrauntoohil|!Croagh Patrick=Monte Patrick|!Slieve Donard=Monte Donard|!Mount Errigal=Monte Errigal|!Slieve League=Monte League|!Slieve Gullion=Monte Gullion", isola: "!Inis Mór=Isola di Inis Mór|!Skellig Michael=Isola di Skellig Michael", citta: "Baile Átha Cliath=Dublino|Corcaigh=Cork|Luimneach=Limerick|Gaillimh=Galway|Port Lairge=Waterford|Cill Chainnigh=Kilkenny" },
      el: { f: "Potamos $|Limni $|Oros $|Dasos $|Nisos $",
        citta: "Athina=Atene|Thessaloniki=Salonicco|Patra=Patrasso|Irakleio=Candia|Larisa=Larissa|Chania=La Canea|Rodos=Rodi|Alexandroupoli=Alessandropoli",
        cittadina: "Nafplio=Nauplia|Delphi=Delfi",
        
        
        regione: "Attiki=Attica|Peloponnisos=Peloponneso|Makedonia=Macedonia|Thraki=Tracia|Ipeiros=Epiro|Thessalia=Tessaglia|Kriti=Creta|Eptanisa=Isole Ionie|Kyklades=Cicladi|Dodekanisa=Dodecaneso|Lakonia=Laconia|Arkadia=Arcadia"
        },
      grc: { f: "Potamos $|Limne $|Oros $|Hyle $|Nesos $",
        citta: "Athenai=Atene|Sparte=Sparta|Thebai=Tebe|Korinthos=Corinto|Argos=Argo|Syrakousai=Siracusa|Miletos=Mileto|Ephesos=Efeso|Halikarnassos=Alicarnasso|Pergamon=Pergamo",
        cittadina: "Delphoi=Delfi|Mykenai=Micene|Tiryns=Tirinto|Eleusis=Eleusi|Epidauros=Epidauro|Chalkis=Calcide|Sicyon=Sicione|Mantineia=Mantinea",
        villaggio: "Marathon=Maratona|Plataiai=Platea|Thermopylai=Termopili|Chaironeia=Cheronea|Leuktra=Leuttra|Aegina=Egina|Salamis=Salamina|Peiraieus=Pireo|Sounion=Capo Sunio",
        
        
        
        
        regione: "Attike=Attica|Lakonike=Laconia|Messenia=Messenia|Elis=Elide|Achaia=Acaia|Argolis=Argolide|Boiotia=Beozia|Phokis=Focide|Thessalia=Tessaglia|Ionia=Ionia|Doris=Doride"
        },
      hi: { f: "$ Nadi|$ Jheel|$ Parvat|$ Van|$ Dweep",
        montagna: "Aravalli=Monti Aravalli|Vindhya=Monti Vindhya|Satpura=Monti Satpura|Nilgiri=Monti Nilgiri", foresta: "!Sundarbans=Foresta Sundarbans|!Dandakaranya=Foresta Dandakaranya|!Naimisharanya=Foresta Naimisharanya", isola: "!Lakshadweep=Isole Lakshadweep|Andaman=Isole Andaman|Nicobar=Isole Nicobar",
        citta: "Delhi=Delhi|Kolkata=Calcutta|Chennai=Madras|Varanasi=Benares",
        
        
        
        regione: "Kashmir=Kashmir|Bengal=Bengala"
        },
      la: { f: "Flumen $|Lacus $|Mons $|Silva $|Insula $",
        montagna: "Alpes=!Alpes=Monti Alpes|Pyrenaei=!Montes Pyrenaei=Monti Pyrenaei", foresta: "!Silva Ciminia=Selva Ciminia|!Silva Hercynia=Selva Hercynia|!Silva Arduenna=Selva Arduenna|!Silva Sila=Selva Sila|!Silva Gallinaria=Selva Gallinaria|!Silva Litana=Selva Litana|!Lucus Feroniae=Bosco Feroniae",
        citta: "Ostia=Ostia|Pompeii=Pompei|Neapolis=Napoli|Brundisium=Brindisi|Mediolanum=Milano|Carthago=Cartagine|Alexandria=Alessandria|Antiochia=Antiochia",
        cittadina: "Tibur=Tivoli|Praeneste=Palestrina|Tusculum=Tuscolo|Arpinum=Arpino|Patavium=Padova|Bononia=Bologna|Florentia=Firenze|Sena=Siena|Perusia=Perugia|Volaterrae=Volterra|Tarentum=Taranto",
        villaggio: "Veii=Veio|Cures=Curi|Aricia=Ariccia|Lanuvium=Lanuvio|Cora=Cori|Anxur=Terracina|Minturnae=Minturno|Caere=Cere|Tarquinii=Tarquinia",
        
        
        
        
        regione: "Latium=Lazio|Etruria=Etruria|Campania=Campania|Samnium=Sannio|Apulia=Puglia|Calabria=Calabria|Gallia=Gallia|Hispania=Spagna|Britannia=Britannia|Germania=Germania|Illyricum=Illirico|Graecia=Grecia"
        }
    };

    // Prefissi per le località verosimili: "forma nativa>italiano" (senza ">" non si traduce).
    const NEW_OLD = {
      fr: ["Neuve-$>Nuova $|Vieux-$>Vecchia $|$", "Petit-$>Piccola $|$"], en: ["New $>Nuova $|$", "Little $>Piccola $|$"],
      de: ["Neu-$>Nuova $|Alt-$>Vecchia $|$", "$dorf>Villaggio di $|$"], es: ["Nueva $>Nuova $|$", "Villa $>Borgo di $|$"],
      pt: ["Nova $>Nuova $|$", "Vila $>Borgo di $|$"], zh: ["Xin $>Nuova $|$", "$ Cun>Villaggio di $|$"],
      ja: ["Shin-$>Nuova $|$", "$-mura>Villaggio di $|$"], ar: ["Madinat $>Città di $|$", "Kafr $>Villaggio di $|$"],
      tr: ["Yeni $>Nuova $|$", "$ Köyü>Villaggio di $|$"], sw: ["Mji wa $>Città di $|$", "Kijiji cha $>Villaggio di $|$"],
      he: ["Kiryat $>Cittadella di $|$", "Kfar $>Villaggio di $|$"], ko: ["Sin-$>Nuova $|$", "$-ri>Villaggio di $|$"],
      ru: ["Novy $>Nuova $|Stary $>Vecchia $|$", "Selo $>Villaggio di $|$"], pl: ["Nowy $>Nuova $|Stary $>Vecchia $|$", "Wieś $>Villaggio di $|$"],
      no: ["Ny $>Nuova $|$", "Lille $>Piccola $|$"], non: ["Nýja-$>Nuova $|$", "Litla-$>Piccola $|$"], ga: ["Baile $>Borgo di $|Dún $>Forte di $|$", "Gleann $>Valle di $|$"],
      el: ["Nea $>Nuova $|$", "Ano $>$ Superiore|Kato $>$ Inferiore|$"], grc: ["Nea $>Nuova $|$", "Palaia $>Vecchia $|$"],
      hi: ["Naya $>Nuova $|$", "Gram $>Villaggio di $|$"], la: ["Nova $>Nuova $|$", "Vicus $>Villaggio di $|$"]
    };

    // Nomi italiani consolidati: prevalgono sulla traduzione del solo termine generico.
    const CONSOLIDATED = {"fr": {"fiume": {"Seine": "Fiume Senna", "Loire": "Fiume Loira", "Rhône": "Fiume Rodano", "Garonne": "Fiume Garonna", "Rhin": "Fiume Reno", "Dordogne": "Fiume Dordogna", "Saône": "Fiume Saona", "Meuse": "Fiume Mosa", "Moselle": "Fiume Mosella", "Marne": "Fiume Marna"}, "lago": {"Lac d'Annecy": "Lago di Annecy", "Lac du Bourget": "Lago del Bourget", "Lac Léman": "Lago Lemano"}, "montagna": {"Mont Blanc": "Monte Bianco", "Mont Ventoux": "Monte Ventoso"}, "isola": {"Corse": "Isola di Corsica"}}, "en": {"fiume": {"Thames": "Fiume Tamigi"}, "lago": {"Lake Superior": "Lago Superiore"}}, "de": {"fiume": {"Rhein": "Fiume Reno", "Elbe": "Fiume Elba", "Donau": "Fiume Danubio", "Main": "Fiume Meno", "Mosel": "Fiume Mosella"}, "lago": {"Bodensee": "Lago di Costanza"}, "foresta": {"Schwarzwald": "Foresta Nera", "Bayerischer Wald": "Selva Bavarese", "Thüringer Wald": "Selva di Turingia", "Teutoburger Wald": "Selva di Teutoburgo"}}, "es": {"fiume": {"Tajo": "Fiume Tago"}, "isola": {"Mallorca": "Isola di Maiorca", "Menorca": "Isola di Minorca", "Gran Canaria": "Gran Canaria"}}, "pt": {"fiume": {"Tejo": "Fiume Tago"}, "isola": {"Madeira": "Isola di Madera"}}, "zh": {"fiume": {"Yangtze": "Fiume Azzurro", "Huanghe": "Fiume Giallo", "Zhujiang": "Fiume delle Perle", "Heilong": "Fiume Amur", "Mekong": "Fiume Mekong"}}, "ar": {"fiume": {"Nil": "Fiume Nilo", "Dijla": "Fiume Tigri", "Furat": "Fiume Eufrate", "Urdun": "Fiume Giordano", "Orontes": "Fiume Oronte"}, "montagna": {"Jabal Katrina": "Monte Santa Caterina", "Tabor": "Monte Tabor"}, "isola": {"Djerba": "Isola di Gerba"}}, "tr": {"fiume": {"Fırat": "Fiume Eufrate", "Dicle": "Fiume Tigri", "Meriç": "Fiume Maritsa", "Menderes": "Fiume Meandro"}, "montagna": {"Ağrı": "Monte Ararat", "Toros": "Monti del Tauro"}}, "sw": {"lago": {"Victoria": "Lago Vittoria", "Tanganyika": "Lago Tanganica"}, "montagna": {"Kilimanjaro": "Kilimangiaro"}, "isola": {"Unguja": "Isola di Zanzibar"}}, "he": {"fiume": {"Yarden": "Fiume Giordano"}, "lago": {"Kinneret": "Lago di Tiberiade", "Yam HaMelach": "Mar Morto"}, "montagna": {"Carmel": "Monte Carmelo", "Moriah": "Monte Moria"}, "foresta": {"Carmel": "Foresta del Carmelo"}}, "ru": {"lago": {"Baikal": "Lago Bajkal", "Peipus": "Lago dei Ciudi"}}, "pl": {"fiume": {"Wisła": "Fiume Vistola", "Odra": "Fiume Oder"}}, "el": {"montagna": {"Olympos": "Monte Olimpo", "Parnassos": "Monte Parnaso", "Pindos": "Monti del Pindo", "Taygetos": "Monte Taigeto"}, "isola": {"Kriti": "Isola di Creta", "Evvoia": "Isola di Eubea", "Lesvos": "Isola di Lesbo", "Rodos": "Isola di Rodi", "Chios": "Isola di Chio", "Kefalonia": "Isola di Cefalonia", "Kerkyra": "Isola di Corfù", "Zakynthos": "Isola di Zante", "Limnos": "Isola di Lemno", "Naxos": "Isola di Nasso"}}, "grc": {"fiume": {"Acheloos": "Fiume Acheloo", "Alpheios": "Fiume Alfeo", "Eurotas": "Fiume Eurota", "Kephisos": "Fiume Cefiso", "Peneios": "Fiume Peneo", "Strymon": "Fiume Strimone", "Maiandros": "Fiume Meandro", "Skamandros": "Fiume Scamandro", "Simois": "Fiume Simoenta", "Ilissos": "Fiume Ilisso", "Inachos": "Fiume Inaco"}, "lago": {"Kopais": "Lago Copaide", "Stymphalia": "Lago di Stinfalo"}, "montagna": {"Olympos": "Monte Olimpo", "Parnassos": "Monte Parnaso", "Helikon": "Monte Elicona", "Kithairon": "Monte Citerone", "Pindos": "Monti del Pindo", "Taygetos": "Monte Taigeto", "Pelion": "Monte Pelio", "Erymanthos": "Monte Erimanto"}, "isola": {"Krete": "Isola di Creta", "Euboia": "Isola di Eubea", "Lesbos": "Isola di Lesbo", "Chios": "Isola di Chio", "Rhodos": "Isola di Rodi", "Delos": "Isola di Delo", "Naxos": "Isola di Nasso", "Paros": "Isola di Paro", "Thera": "Isola di Tera", "Ithake": "Isola di Itaca", "Korkyra": "Isola di Corcira"}}, "hi": {"fiume": {"Ganga": "Fiume Gange", "Indus": "Fiume Indo"}, "montagna": {"Himalaya": "Himalaya"}}, "la": {"fiume": {"Tiberis": "Fiume Tevere", "Padus": "Fiume Po", "Arnus": "Fiume Arno", "Rubico": "Fiume Rubicone", "Rhenus": "Fiume Reno", "Danubius": "Fiume Danubio", "Rhodanus": "Fiume Rodano", "Sequana": "Fiume Senna", "Iberus": "Fiume Ebro", "Tagus": "Fiume Tago", "Nilus": "Fiume Nilo", "Euphrates": "Fiume Eufrate"}, "lago": {"Trasimenus": "Lago Trasimeno", "Benacus": "Lago di Garda", "Larius": "Lago di Como", "Verbanus": "Lago Maggiore", "Sabatinus": "Lago di Bracciano", "Vulsiniensis": "Lago di Bolsena", "Albanus": "Lago di Albano", "Nemorensis": "Lago di Nemi", "Avernus": "Lago d'Averno", "Fucinus": "Lago Fucino", "Lemannus": "Lago Lemano"}, "montagna": {"Vesuvius": "Vesuvio", "Aetna": "Etna", "Soracte": "Monte Soratte", "Apenninus": "Appennini", "Alpes": "Alpi", "Pyrenaei": "Pirenei", "Olympus": "Monte Olimpo", "Atlas": "Monte Atlante", "Taurus": "Monte Tauro", "Parnassus": "Monte Parnaso", "Caucasus": "Caucaso"}, "foresta": {"Silva Ciminia": "Selva Cimina", "Silva Hercynia": "Selva Ercinia", "Silva Arduenna": "Selva delle Ardenne", "Silva Sila": "Sila"}, "isola": {"Sicilia": "Sicilia", "Sardinia": "Isola di Sardegna", "Corsica": "Isola di Corsica", "Ilva": "Isola d'Elba", "Capreae": "Isola di Capri", "Aenaria": "Isola di Ischia", "Melita": "Isola di Malta", "Creta": "Isola di Creta", "Cyprus": "Isola di Cipro", "Rhodus": "Isola di Rodi", "Lesbos": "Isola di Lesbo", "Britannia": "Britannia"}}};
    function geoNative(lang, cat, name) {
      const form = nativeForm(lang, cat, name);
      const fixed = CONSOLIDATED[lang]?.[cat]?.[name];
      return fixed ? { native: form.native, italian: fixed } : form;
    }
    function nativeForm(lang, cat, name) {
      const t = TOPO[lang];
      const i = GEO_CATS.indexOf(cat);
      const entry = (t[cat] || "").split("|").find(e => e.replace(/^!/, "").split("=")[0] === name);
      const fill = s => s.replace("$", () => name);
      const templated = i < 0 ? name : fill(t.f.split("|")[i]);
      if (!entry) return { native: templated, italian: i < 0 ? "" : fill(IT_GENERIC[i]) };
      const parts = entry.split("=");
      if (parts.length === 3) return { native: parts[1].replace(/^!/, ""), italian: parts[2] };
      const native = entry.startsWith("!") ? name : templated;
      let italian = parts[1];
      // Per fiumi, laghi e isole indicati col solo esonimo si aggiunge il generico.
      if (!entry.startsWith("!") && i >= 0 && !/^(Fiume|Lago|Monte|Monti|Foresta|Isola|Isole|Bosco) /.test(italian)) italian = IT_GENERIC[i].replace("$", () => italian);
      return { native, italian };
    }
    function toponym(lang, cat, name) {
      if (lang === "it") return name;
      const { native, italian } = geoNative(lang, cat, name);
      return italian && italian !== native ? `${native} (${italian})` : native;
    }
    // Località verosimile: la base è inventata, il generico è quello della lingua.
    function soundingToponym(lang, cat, base) {
      const i = GEO_CATS.indexOf(cat);
      const fill = s => s.replace("$", () => base);
      if (lang === "it") return i < 0 ? base : fill(IT_GENERIC[i]);
      let native, italian = "";
      if (i >= 0) { native = fill(TOPO[lang].f.split("|")[i]); italian = fill(IT_GENERIC[i]); }
      else if (cat === "regione") native = base;
      else {
        const [a, b = ""] = pick(NEW_OLD[lang][cat === "villaggio" ? 1 : 0].split("|")).split(">");
        native = fill(a); italian = fill(b);
      }
      return italian ? `${native} (${italian})` : native;
    }

    /* ---------- Vie, piazze, viali, strade ---------- */
    const STREET_KINDS = ["via", "piazza", "viale", "strada"];
    const STREET_IT = ["Via", "Piazza", "Viale", "Strada"];
    // t: modelli nativi; s: "specifico=italiano"; p: il modello accetta un cognome non declinato.
    const STREETS = {
      it: { t: "Via $|Piazza $|Viale $|Strada $", p: true, s: "Roma|Garibaldi|Dante|del Mulino|della Stazione|del Mercato|della Fontana|dei Tigli|della Chiesa|dei Mille|del Porto|della Libertà|degli Orti|delle Fornaci|della Pace|del Castello" },
      fr: { t: "Rue $|Place $|Avenue $|Route $", p: true, s: "de la Gare|du Moulin|de l'Église|du Marché|de la Fontaine|des Tilleuls|de la Liberté|de la Paix|du Château|du Port|des Écoles|de la République|Victor Hugo|des Vignes" },
      en: { t: "$ Street|$ Square|$ Avenue|$ Road", p: true, s: "Mill|Church|Station|Park|Market|High|Victoria|King's|Queen's|Bridge|School|Harbour|Castle|Oak" },
      de: { t: "$straße|$platz|$allee|$weg", p: true, s: "Bahnhof|Schiller|Goethe|Garten|Mühlen|Linden|Kirch|Markt|Schloss|Brunnen|Berg|Rosen|Hafen|Wald" },
      es: { t: "Calle $|Plaza $|Avenida $|Camino $", p: true, s: "Mayor|de la Fuente|del Molino|de la Iglesia|del Mercado|de la Estación|de la Libertad|de la Paz|del Puerto|del Castillo|Cervantes|de la Constitución|de los Olivos|del Río" },
      pt: { t: "Rua $|Praça $|Avenida $|Estrada $", p: true, s: "da Liberdade|do Comércio|da Igreja|do Moinho|da Estação|do Mercado|da Fonte|do Porto|do Castelo|da República|de Camões|das Flores|da Paz|do Sol" },
      zh: { t: "$ Lu|$ Guangchang|$ Dadao|$ Gonglu", s: "Tian'anmen|Renmin|Zhongshan|Jiefang|Heping|Jianshe|Xinhua|Wenhua|Shengli|Changan|Beihai|Guangming|Qingnian|Youyi|Huayuan" },
      ja: { t: "$-dori|$ Hiroba|$ Odori|$ Kaido", s: "Sakura|Chuo|Ekimae|Midori|Heiwa|Sakae|Hanazono|Matsubara|Asahi|Ginza|Honmachi|Aoba|Minato|Yanagi" },
      ar: { t: "Shari' $|Maydan $|Jadat $|Tariq $", p: true, s: "al-Salam|al-Nasr|al-Hurriyya|al-Nil|al-Jumhuriyya|al-Suq|al-Ward|al-Nakhil|al-Mina|al-Qal'a|al-Jami'a|al-Istiqlal|al-Bahr|al-Zaytun" },
      tr: { t: "$ Sokağı|$ Meydanı|$ Bulvarı|$ Yolu", p: true, s: "Cumhuriyet|İstiklal|Atatürk|İnönü|Gül|Çınar|Liman|Çarşı|İstasyon|Zafer|Barış|Hürriyet|Değirmen|Kale" },
      sw: { t: "Mtaa wa $|Uwanja wa $|Barabara Kuu ya $|Barabara ya $", p: true, s: "Uhuru|Amani|Umoja|Soko|Bandari|Shule|Stesheni|Mnazi|Mwembe|Jamhuri|Azimio|Nyerere|Bahari|Kanisa" },
      he: { t: "Rehov $|Kikar $|Sderot $|Derekh $", p: true, s: "HaShalom|HaAtzmaut|Herzl|HaZayit|HaNamal|HaShuk|HaGefen|HaTamar|HaYam|HaRakevet|Ben Gurion|HaPrahim|HaRimon|HaNevi'im" },
      ko: { t: "$-gil|$ Gwangjang|$-daero|$-ro", s: "Jungang|Yeokjeon|Pyeonghwa|Haengbok|Cheongnyong|Sajik|Munhwa|Tongil|Sejong|Chungmu|Namsan|Haean|Songjuk|Mugunghwa" },
      ru: { t: "Ulitsa $|Ploshchad $|Prospekt $|Doroga $", s: "Mira|Svobody|Truda|Pobedy|Gagarina|Pushkina|Gogolya|Chekhova|Lomonosova|Stroiteley|Kosmonavtov|Druzhby|Yunosti|Revolyutsii" },
      pl: { t: "ulica $|plac $|aleja $|droga $", s: "Wolności|Pokoju|Róż|Lip|Mickiewicza|Chopina|Słowackiego|Sienkiewicza|Kopernika|Zwycięstwa|Niepodległości|Solidarności|Młynarzy|Rybaków" },
      no: { t: "$gata|$plassen|$alléen|$veien", s: "Kirke|Strand|Park|Skole|Havne|Ibsen|Bjørke|Torg|Mølle|Skog|Sol|Sjø|Fjell|Slotts" },
      non: { t: "$gata|$torg|$braut|$vegr", s: "Kirkju|Skipa|Smiðju|Konungs|Þórs|Freys|Brúar|Naust|Kaup|Strand" },
      ga: { t: "Sráid $|Cearnóg $|Ascaill $|Bóthar $", s: "an Mhuilinn|an Mhargaidh|na Trá|na hEaglaise|an Stáisiúin|Uí Chonaill|an Phiarsaigh|na Mara|an Droichid|na Scoile|an Chaisleáin|na Coille|na Saoirse|an Tobair" },
      el: { t: "Odos $|Plateia $|Leoforos $|Dromos $", s: "Eleftherias|Eirinis|Omirou|Solonos|Aristotelous|Athinas|Nikis|Irakleous|Dimokratias|Anexartisias|Ermou|Platonos|Sokratous|Agoras" },
      grc: { t: "Stenopos $|Agora $|Plateia $|Hodos $", s: "Athenas|Apollonos|Dios|Hermou|Nikes|Eirenes|Demetros|Heras|Poseidonos|Artemidos|Dionysou|Hestias|Herakleous|Asklepiou" },
      hi: { t: "$ Marg|$ Chowk|$ Path|$ Sadak", p: true, s: "Gandhi|Nehru|Tagore|Shanti|Station|Bazaar|Mandir|Vivekananda|Subhash|Azad|Ganga|Kamal|Netaji|Sardar Patel" },
      la: { t: "Vicus $|Forum $|Platea $|Via $", s: "Pacis|Concordiae|Victoriae|Iovis|Vestae|Minervae|Libertatis|Fortunae|Apollinis|Martis|Dianae|Mercurii|Salutis|Fontis" }
    };
    function streetName(lang, kind) {
      const set = STREETS[lang];
      const i = STREET_KINDS.indexOf(kind);
      let name = pick(set.s.split("|"));
      // Il tedesco compone il cognome col generico; turco, ebraico e simili lo lasciano invariato.
      if (set.p && Math.random() < 0.3) name = properName();
      const full = set.t.split("|")[i].replace("$", () => name);
      return lang === "it" ? full : `${full} (${STREET_IT[i]} ${name})`;
    }

    /* ---------- Continenti e paesi ---------- */
    const LARGE_LABELS = { continente: "Continenti", paese: "Paesi" };
    // Forma nella lingua di riferimento; "=italiano" dove è diversa.
    const LARGE = {};
    (function () {
      // Ordine comune: Europa, Asia, Africa, Nord America, Sud America, Oceania, Antartide
      const contIt = ["Europa", "Asia", "Africa", "America del Nord", "America del Sud", "Oceania", "Antartide"];
      // Ordine comune dei paesi: Italia, Francia, Germania, Spagna, Portogallo, Inghilterra, Irlanda, Norvegia, Svezia, Polonia,
      // Russia, Grecia, Turchia, Egitto, Marocco, Kenya, India, Cina, Giappone, Corea, Brasile, Messico, Canada, Australia
      const landIt = ["Italia", "Francia", "Germania", "Spagna", "Portogallo", "Inghilterra", "Irlanda", "Norvegia", "Svezia", "Polonia", "Russia", "Grecia", "Turchia", "Egitto", "Marocco", "Kenya", "India", "Cina", "Giappone", "Corea", "Brasile", "Messico", "Canada", "Australia"];
      const set = (lang, cont, land) => {
        const pair = (list, it) => list.split("|").map((n, i) => !it || n === it[i] ? n : `${n}=${it[i]}`);
        LARGE[lang] = { continente: pair(cont, contIt), paese: pair(land, landIt) };
      };
      set("it", contIt.join("|"), landIt.join("|"));
      set("fr", "Europe|Asie|Afrique|Amérique du Nord|Amérique du Sud|Océanie|Antarctique", "Italie|France|Allemagne|Espagne|Portugal|Angleterre|Irlande|Norvège|Suède|Pologne|Russie|Grèce|Turquie|Égypte|Maroc|Kenya|Inde|Chine|Japon|Corée|Brésil|Mexique|Canada|Australie");
      set("en", "Europe|Asia|Africa|North America|South America|Oceania|Antarctica", "Italy|France|Germany|Spain|Portugal|England|Ireland|Norway|Sweden|Poland|Russia|Greece|Turkey|Egypt|Morocco|Kenya|India|China|Japan|Korea|Brazil|Mexico|Canada|Australia");
      set("de", "Europa|Asien|Afrika|Nordamerika|Südamerika|Ozeanien|Antarktika", "Italien|Frankreich|Deutschland|Spanien|Portugal|England|Irland|Norwegen|Schweden|Polen|Russland|Griechenland|Türkei|Ägypten|Marokko|Kenia|Indien|China|Japan|Korea|Brasilien|Mexiko|Kanada|Australien");
      set("es", "Europa|Asia|África|América del Norte|América del Sur|Oceanía|Antártida", "Italia|Francia|Alemania|España|Portugal|Inglaterra|Irlanda|Noruega|Suecia|Polonia|Rusia|Grecia|Turquía|Egipto|Marruecos|Kenia|India|China|Japón|Corea|Brasil|México|Canadá|Australia");
      set("pt", "Europa|Ásia|África|América do Norte|América do Sul|Oceânia|Antártida", "Itália|França|Alemanha|Espanha|Portugal|Inglaterra|Irlanda|Noruega|Suécia|Polónia|Rússia|Grécia|Turquia|Egito|Marrocos|Quénia|Índia|China|Japão|Coreia|Brasil|México|Canadá|Austrália");
      set("zh", "Ouzhou|Yazhou|Feizhou|Bei Meizhou|Nan Meizhou|Dayangzhou|Nanjizhou", "Yidali|Faguo|Deguo|Xibanya|Putaoya|Yinggelan|Ai'erlan|Nuowei|Ruidian|Bolan|Eluosi|Xila|Tu'erqi|Aiji|Moluoge|Kenniya|Yindu|Zhongguo|Riben|Hanguo|Baxi|Moxige|Jianada|Aodaliya");
      set("ja", "Yōroppa|Ajia|Afurika|Kita Amerika|Minami Amerika|Ōseania|Nankyoku", "Itaria|Furansu|Doitsu|Supein|Porutogaru|Igirisu|Airurando|Noruwē|Suwēden|Pōrando|Roshia|Girisha|Toruko|Ejiputo|Morokko|Kenia|Indo|Chūgoku|Nihon|Kankoku|Burajiru|Mekishiko|Kanada|Ōsutoraria");
      set("ar", "Urubba|Asiya|Ifriqiya|Amrika ash-Shamaliyya|Amrika al-Janubiyya|Uqiyanusiya|al-Qutb al-Janubi", "Italiya|Faransa|Almaniya|Isbaniya|al-Burtughal|Inkiltira|Irlanda|an-Nurwij|as-Suwayd|Bulanda|Rusiya|al-Yunan|Turkiya|Misr|al-Maghrib|Kiniya|al-Hind|as-Sin|al-Yaban|Kuriya|al-Barazil|al-Maksik|Kanada|Usturaliya");
      set("tr", "Avrupa|Asya|Afrika|Kuzey Amerika|Güney Amerika|Okyanusya|Antarktika", "İtalya|Fransa|Almanya|İspanya|Portekiz|İngiltere|İrlanda|Norveç|İsveç|Polonya|Rusya|Yunanistan|Türkiye|Mısır|Fas|Kenya|Hindistan|Çin|Japonya|Kore|Brezilya|Meksika|Kanada|Avustralya");
      set("sw", "Ulaya|Asia|Afrika|Amerika ya Kaskazini|Amerika ya Kusini|Oceania|Antaktika", "Italia|Ufaransa|Ujerumani|Hispania|Ureno|Uingereza|Ireland|Norwei|Uswidi|Polandi|Urusi|Ugiriki|Uturuki|Misri|Moroko|Kenya|India|Uchina|Japani|Korea|Brazili|Meksiko|Kanada|Australia");
      set("he", "Eiropa|Asia|Afrika|Tzfon America|Drom America|Oceania|Antarktika", "Italya|Tzarfat|Germanya|Sfarad|Portugal|Angliya|Irland|Norvegya|Shvedya|Polin|Rusya|Yavan|Turkiya|Mitzrayim|Maroko|Kenya|Hodu|Sin|Yapan|Korea|Brazil|Meksiko|Kanada|Ostralya");
      set("ko", "Yureop|Asia|Apeurika|Bug-amerika|Nam-amerika|Oseania|Namgeuk", "Itallia|Peurangseu|Dogil|Seupein|Poreutugal|Yeongguk|Aillaendeu|Noreuwei|Seuweden|Pollandeu|Reosia|Geuriseu|Twireukiye|Ijipteu|Moroko|Kenya|Indo|Jungguk|Ilbon|Hanguk|Beurajil|Meksiko|Kaenada|Hoju");
      set("ru", "Yevropa|Aziya|Afrika|Severnaya Amerika|Yuzhnaya Amerika|Okeaniya|Antarktida", "Italiya|Frantsiya|Germaniya|Ispaniya|Portugaliya|Angliya|Irlandiya|Norvegiya|Shvetsiya|Polsha|Rossiya|Gretsiya|Turtsiya|Yegipet|Marokko|Keniya|Indiya|Kitay|Yaponiya|Koreya|Braziliya|Meksika|Kanada|Avstraliya");
      set("pl", "Europa|Azja|Afryka|Ameryka Północna|Ameryka Południowa|Oceania|Antarktyda", "Włochy|Francja|Niemcy|Hiszpania|Portugalia|Anglia|Irlandia|Norwegia|Szwecja|Polska|Rosja|Grecja|Turcja|Egipt|Maroko|Kenia|Indie|Chiny|Japonia|Korea|Brazylia|Meksyk|Kanada|Australia");
      set("no", "Europa|Asia|Afrika|Nord-Amerika|Sør-Amerika|Oseania|Antarktis", "Italia|Frankrike|Tyskland|Spania|Portugal|England|Irland|Norge|Sverige|Polen|Russland|Hellas|Tyrkia|Egypt|Marokko|Kenya|India|Kina|Japan|Korea|Brasil|Mexico|Canada|Australia");
      set("ga", "An Eoraip|An Áise|An Afraic|Meiriceá Thuaidh|Meiriceá Theas|An Aigéine|Antartaice", "An Iodáil|An Fhrainc|An Ghearmáin|An Spáinn|An Phortaingéil|Sasana|Éire|An Iorua|An tSualainn|An Pholainn|An Rúis|An Ghréig|An Tuirc|An Éigipt|Maracó|An Chéinia|An India|An tSín|An tSeapáin|An Chóiré|An Bhrasaíl|Meicsiceo|Ceanada|An Astráil");
      set("el", "Evropi|Asia|Afriki|Voreia Ameriki|Notia Ameriki|Okeania|Antarktiki", "Italia|Gallia|Germania|Ispania|Portogalia|Anglia|Irlandia|Norvigia|Souidia|Polonia|Rosia|Ellada|Tourkia|Aigyptos|Maroko|Kenya|India|Kina|Iaponia|Korea|Vrazilia|Mexiko|Kanadas|Afstralia");
      set("hi", "Yurop|Eshiya|Afrika|Uttari Amerika|Dakshini Amerika|Oshiniya|Antarktika", "Itali|Frans|Jarmani|Spen|Purtagal|Inglaind|Ayarlaind|Narve|Sviden|Polaind|Rus|Yunan|Turki|Misr|Morakko|Kenya|Bharat|Chin|Japan|Koriya|Brazil|Meksiko|Kanada|Ostreliya");
      // Lingue storiche: solo terre note ai parlanti.
      LARGE.la = { continente: ["Europa", "Asia", "Africa"],
        paese: "Italia|Gallia=Gallia|Germania|Hispania=Spagna|Lusitania|Britannia|Hibernia=Irlanda|Graecia=Grecia|Aegyptus=Egitto|Mauretania|Numidia|Dacia|Thracia=Tracia|Macedonia|Illyricum=Illirico|Syria=Siria|Iudaea=Giudea|Armenia|Parthia=Partia|India|Sarmatia|Raetia=Rezia|Noricum=Norico|Pannonia".split("|") };
      LARGE.grc = { continente: ["Europe=Europa", "Asia", "Libye=Africa"],
        paese: "Hellas=Grecia|Italia|Keltike=Gallia|Iberia|Aigyptos=Egitto|Persis=Persia|Media|Lydia=Lidia|Phrygia=Frigia|Karia=Caria|Lykia=Licia|Kilikia=Cilicia|Phoinike=Fenicia|Syria=Siria|Skythia=Scizia|Thrake=Tracia|Makedonia=Macedonia|Epeiros=Epiro|Aithiopia=Etiopia|India|Baktria=Battria|Kolchis=Colchide|Armenia|Arabia".split("|") };
      LARGE.non = { continente: ["Evrópá=Europa", "Ásíá=Asia", "Affríká=Africa"],
        paese: "Nóregr=Norvegia|Svíþjóð=Svezia|Danmörk=Danimarca|Ísland=Islanda|Grœnland=Groenlandia|England=Inghilterra|Skotland=Scozia|Írland=Irlanda|Bretland=Galles|Frakkland=Francia|Saxland=Germania|Spánland=Spagna|Valland=Gallia|Langbarðaland=Longobardia|Grikkland=Grecia|Garðaríki=Rus'|Finnland=Finlandia|Eistland=Estonia|Kúrland=Curlandia|Vindland=Terra dei Venedi|Serkland=Terra dei Saraceni|Jórsalaland=Terrasanta|Vínland=Vinlandia|Markland".split("|") };
    })();
    // Terminazioni per i nomi inventati.
    const LARGE_ENDINGS = {
      it: "ia|ania|onia|aria", fr: "ie|anie|onie|once", en: "ia|land|mark|ary", de: "land|ien|reich|mark", es: "ia|ania|landia|onia",
      pt: "ia|ânia|lândia|ónia", zh: "guo|zhou", ja: "koku|shū", ar: "iya|istan", tr: "istan|eli|ya", sw: "ia|land", he: "ya|ia",
      ko: "guk|guo", ru: "iya|skaya Zemlya|land", pl: "ia|ja|ska", no: "land|rike|mark", non: "land|ríki|mörk", ga: "ia|e",
      el: "ia|iki", grc: "ia|ike|is", hi: "desh|sthan|a", la: "ia|ania|ica|itania"
    };
    function generateLarge(kind) {
      const cat = state.category;
      if (cat === "reali") {
        const [native, italian] = pick(LARGE[state.language][kind]).split("=");
        return italian && italian !== native ? `${native} (${italian})` : native;
      }
      if (cat === "sounding") {
        const lang = state.language;
        const real = new Set([...LARGE[lang].paese, ...LARGE[lang].continente, ...(REAL_DB[lang].geo.regione || [])].map(x => x.split("=")[0].toLocaleLowerCase()));
        for (let i = 0; i < 30; i++) {
          const root = generateMarkovName(lang, "geo:regione", state.markovOrder, state.complexity);
          if (!root) continue;
          const vowels = "aeiouyàáâäåéèêëíìîïóòôöúùûüāēīōūæœø";
          let stem = root.split(/[ -]/).pop()
            .replace(/(land|lönd|mörk|mark|ríki|rike|reich|burg|stan|zhou|guo|koku|desh)$/i, "")
            .replace(new RegExp(`[${vowels}]+$`, "i"), "");
          // Il cinese richiede sillabe intere: non si possono troncare.
          if (lang === "zh") stem = pick("An|Bai|Chang|Da|Feng|Guang|Han|Hua|Jin|Ling|Long|Ming|Ning|Ping|Qing|Tian|Xi|Yong|Yun|Zhao".split("|")) + pick(["", "an", "ling", "yang", "he", "ping"]);
          const end = pick(LARGE_ENDINGS[lang].split("|"));
          // Niente raddoppi né ammassi di consonanti alla giunzione.
          const consonantEnd = !vowels.includes(end[0].toLocaleLowerCase());
          const cluster = new RegExp(`[^${vowels}]{2}$`, "i");
          if (stem.length < 3 || !new RegExp(`[${vowels}]`, "i").test(stem)) continue;
          if (lang !== "zh" && consonantEnd && cluster.test(stem)) continue;
          if (stem.toLocaleLowerCase().endsWith(end.toLocaleLowerCase())) continue;
          const name = capitalize(cleanWord(stem + end));
          if (name.length > 4 && !real.has(name.toLocaleLowerCase())) return name;
        }
        return "";
      }
      let root;
      if (cat === "fantasy") {
        const r = FANTASY_RACES[state.race];
        root = pick(r.onset) + pick(r.nucleus) + pick(r.coda) + (Math.random() < 0.5 ? pick(r.nucleus) + pick(["n", "r", "l", "th", "s", "m"]) : "");
      } else {
        root = pick(["Ar", "Vel", "Xan", "Or", "Ker", "Tal", "Ny", "Zen", "Cor", "Eri", "Hel", "Sol"]) + pick(["a", "e", "i", "o"]) + pick(["d", "l", "n", "r", "s", "th", "v", "x"]);
      }
      const ends = kind === "continente" ? ["ia", "ar", "or", "en", "ea", "os"] : ["ia", "and", "mar", "or", "eth", "un"];
      const name = capitalize(cleanWord(root + pick(ends)));
      const forms = kind === "continente"
        ? (cat === "fantasy" ? ["$", "$", "Terre di $", "Continente di $"] : ["$", "Continente $", "Massa continentale $"])
        : (cat === "fantasy" ? ["$", "Regno di $", "Impero di $", "Principato di $", "Ducato di $", "Terre Libere di $"] : ["$", "Repubblica di $", "Federazione di $", "Confederazione di $", "Protettorato di $", "Unione di $"]);
      return pick(forms).replace("$", () => name);
    }

    const GEO_SUBTYPES_STANDARD = [
      { value: "all", label: "Tutte le località geografiche" },
      { value: "citta", label: "Città" },
      { value: "cittadina", label: "Cittadine" },
      { value: "villaggio", label: "Villaggi" },
      { value: "fiume", label: "Fiumi" },
      { value: "lago", label: "Laghi" },
      { value: "montagna", label: "Montagne" },
      { value: "foresta", label: "Foreste" },
      { value: "regione", label: "Regioni / Valli" },
      { value: "isola", label: "Isole / Baie" },
      ...Object.entries({ ...LARGE_LABELS, ...STRUCT_LABELS }).map(([value, label]) => ({ value, label }))
    ];

    const GEO_SUBTYPES_SCIFI = [
      { value: "all", label: "Tutte le località" },
      { value: "pianeta", label: "Pianeti" },
      { value: "sistema", label: "Sistemi Stellari" },
      { value: "stazione", label: "Stazioni Orbitali" },
      { value: "colonia", label: "Colonie" },
      { value: "nebulosa", label: "Nebulose" },
      { value: "settore", label: "Settori Spaziali" },
      ...Object.entries({ ...LARGE_LABELS, ...STRUCT_LABELS }).map(([value, label]) => ({ value, label }))
    ];

    /* =====================================================================
       STATO APPLICAZIONE
       ===================================================================== */
    const state = {
      category: "reali",
      language: "it",
      race: "orchi",
      type: "maschile",
      geoSubtype: "all",
      includeSurname: true,
      includeEpithet: false,
      complexity: "medium",
      markovOrder: 3,
      count: 10,
      fantasyIdentity: "",
      setting: "auto"
    };

    let lastGeo = "";

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    function capitalize(str) { return str ? str.charAt(0).toUpperCase() + str.slice(1) : ""; }
    function cleanWord(str) {
      return str
        .replace(/([a-zàèéìòùäöü])\1\1+/gi, "$1$1")
        .replace(/''+/g, "'")
        .replace(/--+/g, "-")
        .replace(/\s\s+/g, " ")
        .trim();
    }

    /* =====================================================================
       GENERATORI
       ===================================================================== */
    function generateReal() {
      const db = REAL_DB[state.language];
      if (state.type === "maschile" || state.type === "femminile") {
        const pool = state.type === "maschile" ? db.male : db.female;
        const first = pick(pool);
        return state.includeSurname ? `${first} ${pick(db.surnames)}` : first;
      }
      const keys = state.geoSubtype === "all" ? Object.keys(db.geo) : [state.geoSubtype];
      lastGeo = pick(keys);
      return toponym(state.language, lastGeo, pick(db.geo[lastGeo]));
    }

    function generateSounding() {
      const lang = state.language;
      const order = state.markovOrder;
      const complexity = state.complexity;
      if (state.type === "maschile" || state.type === "femminile") {
        const bucket = state.type === "maschile" ? "male" : "female";
        const first = generateMarkovName(lang, bucket, order, complexity);
        if (!first) return null;
        if (state.includeSurname) {
          const sur = generateMarkovName(lang, "surnames", order, complexity);
          return sur ? `${first} ${sur}` : first;
        }
        return first;
      }
      const prefixes = GEO_PREFIXES_BY_LANG[lang];
      const keys = Object.keys(prefixes || {});
      const key = state.geoSubtype === "all" ? pick(keys) : state.geoSubtype;
      lastGeo = key;
      const base = generateMarkovName(lang, `geo:${key}`, order, complexity);
      if (!base) return null;
      return soundingToponym(lang, key, cleanWord(base));
    }

    const FANTASY_RECENT_ONSETS = {};

    function pickFantasyOnset(spec) {
      const key = state.race || "default";
      const recent = FANTASY_RECENT_ONSETS[key] || [];
      const available = spec.onset.filter(x => !recent.includes(x.charAt(0)));
      const onset = pick(available.length ? available : spec.onset);
      recent.push(onset.charAt(0));
      if (recent.length > 10) recent.shift();
      FANTASY_RECENT_ONSETS[key] = recent;
      return onset;
    }

    function createCultureRoot(spec) {
      const roll = Math.random();
      const syllables = state.complexity === "short" ? 1
        : state.complexity === "long" ? (roll < 0.65 ? 3 : 4)
        : roll < 0.2 ? 1 : 2;
      let root = "";
      for (let i = 0; i < syllables; i++) {
        const onset = i === 0 ? pickFantasyOnset(spec) : pick(spec.onset);
        const nucleus = pick(spec.nucleus);
        const coda = spec.coda && Math.random() < 0.48 ? pick(spec.coda.filter(Boolean).length ? spec.coda.filter(Boolean) : spec.coda) : "";
        root += onset + nucleus + coda;
      }
      return cleanWord(root).toLowerCase();
    }

    function getFantasySpec() {
      const base = FANTASY_RACES[state.race];
      const spec = { ...base, onset: [...base.onset], nucleus: [...base.nucleus], coda: [...(base.coda || [])] };
      const raw = String(state.fantasyIdentity || "").trim();
      if (!raw) return spec;
      const fields = {};
      raw.split(";").forEach(part => {
        const m = part.match(/^\s*(attacchi|onset|vocali|nuclei|nucleus|code|coda)\s*:\s*(.+)$/i);
        if (m) fields[m[1].toLowerCase()] = m[2].split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
      });
      const onset = fields.attacchi || fields.onset;
      const nucleus = fields.vocali || fields.nuclei || fields.nucleus;
      const coda = fields.code || fields.coda;
      if (onset?.length) spec.onset = onset;
      if (nucleus?.length) spec.nucleus = nucleus;
      if (coda?.length) spec.coda = coda;
      return spec;
    }

    function generateCultureGivenName(spec, ending) {
      const root = createCultureRoot(spec);
      const stem = Math.random() < 0.78 ? root : root.slice(0, Math.max(2, Math.ceil(root.length * 0.65)));
      return capitalize(cleanWord(stem + pick(ending)));
    }

    function generateCultureSurname(spec) {
      const root = createCultureRoot(spec);
      const surnameEnding = spec.surnameEnd ? pick(spec.surnameEnd) : pick(spec.maleEnd);
      const stem = Math.random() < 0.58 ? root : root.slice(-Math.max(2, Math.ceil(root.length * 0.65)));
      return capitalize(cleanWord(stem + surnameEnding));
    }

    function generateFantasy() {
      const spec = getFantasySpec();
      if (state.type === "maschile" || state.type === "femminile") {
        const ends = state.type === "maschile" ? spec.maleEnd : spec.femaleEnd;
        const parts = [generateCultureGivenName(spec, ends)];
        if (state.includeSurname && spec.surnameEnd) parts.push(generateCultureSurname(spec));
        if (state.includeEpithet && spec.epithets) parts.push(pick(spec.epithets));
        return parts.join(" ");
      }
      const root = createCultureRoot(spec);
      const base = capitalize(cleanWord(root + pick(spec.geoEnd)));
      const prefixMap = {
        citta: ["Cittadella di ", "Rocca di ", ""],
        cittadina: ["Borgo di ", "Avamposto di ", ""],
        villaggio: ["Villaggio di ", ""],
        fiume: ["Fiume ", "Torrente "],
        lago: ["Lago di ", "Specchio di "],
        montagna: ["Picco di ", "Monte ", "Cima di "],
        foresta: ["Foresta di ", "Bosco di ", "Selva di "],
        regione: ["Valle di ", "Terre di ", ""],
        isola: ["Isola di ", "Baia di ", "Capo "]
      };
      const sub = state.geoSubtype === "all" ? pick(Object.keys(prefixMap)) : state.geoSubtype;
      lastGeo = sub;
      return cleanWord(pick(prefixMap[sub]) + base);
    }

    function scifiSyllableCount(len) {
      if (len === "short") return 1;
      if (len === "long") return 3 + (Math.random() < 0.35 ? 1 : 0);
      return 2 + (Math.random() < 0.25 ? 1 : 0);
    }

    function generateAlienWord(spec, len, endingPool) {
      const count = scifiSyllableCount(len);
      let word = "";
      for (let i = 0; i < count; i++) {
        const onsetPool = i === 0 ? spec.onset : spec.onset.filter(x => x.length <= 2);
        word += pick(onsetPool.length ? onsetPool : spec.onset) + pick(spec.nucleus);
        if (i < count - 1 && spec.coda && Math.random() < 0.42) {
          const codas = spec.coda.filter(Boolean);
          if (codas.length) word += pick(codas);
        }
      }
      if (endingPool && endingPool.length) word += pick(endingPool);
      return capitalize(cleanWord(word));
    }

    const HUMAN_FUTURE_VARIANTS = {
      prefix: ["Ari","Neo","Al","El","Ka","Ma","Sol","Li","An","Sa","No","Va"],
      suffix: ["an","en","el","ia","in","or","a","is","on","e","as","o"],
      surnamePrefix: ["De ","Van ","Al ","Ben ","Neo-","Nova-","Sol-","Or-"],
      surnameSuffix: ["son","sen","ov","ic","ari","ian","ez","escu","ato","ski","ova","man"]
    };

    function evolveHumanName(base, isSurname) {
      const roll = Math.random();
      if (roll < 0.58) return base;
      if (roll < 0.78) {
        const cut = Math.max(2, Math.floor(base.length * (0.55 + Math.random() * 0.25)));
        return base.slice(0, cut) + pick(HUMAN_FUTURE_VARIANTS.suffix);
      }
      if (isSurname) return pick(HUMAN_FUTURE_VARIANTS.surnamePrefix) + base;
      return pick(HUMAN_FUTURE_VARIANTS.prefix) + base.toLowerCase();
    }

    function generateHumanScifi(isGeo) {
      const spec = SCIFI_RACES.umani_scifi;
      if (isGeo) {
        const bases = ["Aurora","Ceres","New Geneva","Port Meridian","Kepler","Vesper","Arcadia","Tycho","Aster","Nairobi","Shackleton","Eos","Horizon","Lagrange","Mistral","Calypso"];
        const endings = {
          pianeta: [""," Prime"," Secundus","-4","-9"],
          sistema: [" System"," Binary"," Cluster"," Reach"],
          stazione: [" Station"," Orbital"," Hub"," Terminal"],
          colonia: [" Colony"," Settlement"," Habitat"," Enclave"],
          nebulosa: [" Nebula"," Cloud"," Veil"],
          settore: [" Sector"," Quadrant"," Zone"," Expanse"]
        };
        const key = state.geoSubtype === "all" ? pick(Object.keys(endings)) : state.geoSubtype;
        const base = pick(bases), end = pick(endings[key] || endings.pianeta);
        const kinds = { " Prime": "$ Primo", " Secundus": "$ Secondo", " System": "Sistema $", " Binary": "Sistema binario $", " Cluster": "Ammasso $", " Reach": "Frontiera di $",
          " Station": "Stazione $", " Orbital": "Orbitale $", " Hub": "Nodo $", " Terminal": "Terminal $", " Colony": "Colonia $", " Settlement": "Insediamento $",
          " Habitat": "Habitat $", " Enclave": "Enclave $", " Nebula": "Nebulosa $", " Cloud": "Nube di $", " Veil": "Velo di $", " Sector": "Settore $",
          " Quadrant": "Quadrante $", " Zone": "Zona $", " Expanse": "Distesa di $" };
        const known = { "New Geneva": "Nuova Ginevra", "Port Meridian": "Porto Meridiano", "Ceres": "Cerere", "Horizon": "Orizzonte" };
        const it = (kinds[end] || "$" + end).replace("$", known[base] || base);
        return it === base + end ? it : `${base + end} (${it})`;
      }
      const pool = state.type === "maschile" ? spec.humanMale : spec.humanFemale;
      const parts = [evolveHumanName(pick(pool), false)];
      if (state.includeSurname) parts.push(evolveHumanName(pick(spec.humanSurnames), true));
      if (state.includeEpithet) parts.push(pick(spec.epithets));
      return parts.join(" ");
    }

    function generateSyntheticName(isGeo) {
      const prefixes = ["AX","NEX","OR","SYN","KAI","VTR","HEL","Q","MN","ION","CY","AT","EX","THR"];
      const greek = ["ALPHA","BETA","GAMMA","DELTA","EPSILON","ZETA","ETA","THETA","IOTA","KAPPA","LAMBDA","MU","SIGMA","OMEGA"];
      const roles = ["Custode","Analista","Navigatore","Archivista","Interprete","Supervisore","Sentinella","Oracolo","Mediatore","Cartografo"];
      const letters = "ABCDEFGHJKLMNPRSTUVWXYZ";
      const serial = () => String(Math.floor(1000 + Math.random() * 899000)).padStart(6, "0");
      const checksum = () => Math.floor(Math.random() * 10);
      const code = () => `${pick(prefixes)}-${pick(letters)}${Math.floor(10 + Math.random() * 90)}.${serial()}`;
      const designation = () => `${pick(greek)}-${String(Math.floor(1 + Math.random() * 24)).padStart(2, "0")}`;

      if (isGeo) {
        const geoTags = {
          pianeta: ["Mondo","Pianeta","Corpo"],
          sistema: ["Sistema","Cluster","Complesso"],
          stazione: ["Stazione","Nodo","Piattaforma"],
          colonia: ["Habitat","Colonia","Insediamento"],
          nebulosa: ["Nebulosa","Regione","Nube"],
          settore: ["Settore","Quadrante","Zona"]
        };
        const tagKey = state.geoSubtype === "all" ? pick(Object.keys(geoTags)) : state.geoSubtype;
        const tag = pick(geoTags[tagKey] || geoTags.pianeta);
        return pick([`${tag} ${pick(greek)}-${Math.floor(1 + Math.random() * 99)}`, `${tag} ${code()}`, `${tag} ${pick(prefixes)}-${serial()}`]);
      }
      const forms = [
        () => `${code()}-${checksum()}`,
        () => `${pick(greek)}-${String(Math.floor(1 + Math.random() * 99)).padStart(2, "0")}`,
        () => `${pick(prefixes)}${pick(letters)}-${serial()}`,
        () => `IA-${pick(greek)}.${String(Math.floor(1 + Math.random() * 999)).padStart(3, "0")}`,
        () => `${pick(prefixes)}-${pick(roles).toUpperCase()}-${Math.floor(1 + Math.random() * 99)}`
      ];
      let result = pick(forms)();
      if (state.complexity === "short") result = result.split(/[.-]/).slice(0, 2).join("-");
      else if (state.complexity === "long") result += `/${pick(letters)}${pick(letters)}-${serial()}`;
      if (state.includeSurname) result += ` ${designation()}`;
      if (state.includeEpithet) result += ` — ${pick(roles)}`;
      return result;
    }

    function generateScifi() {
      const spec = SCIFI_RACES[state.race];
      const isGeo = state.type === "localita";
      if (spec.mode === "synthetic") return generateSyntheticName(isGeo);
      if (spec.mode === "human") return generateHumanScifi(isGeo);

      if (!isGeo) {
        const ends = state.type === "maschile" ? spec.maleEnd : spec.femaleEnd;
        const parts = [generateAlienWord(spec, state.complexity, ends)];
        if (state.includeSurname) {
          if (spec.surnames) parts.push(pick(spec.surnames));
          else if (spec.surnameEnd) parts.push(generateAlienWord(spec, state.complexity, spec.surnameEnd));
        }
        if (state.includeEpithet && spec.epithets) parts.push(pick(spec.epithets));
        return parts.join(" ");
      }
      const base = generateAlienWord(spec, state.complexity, spec.maleEnd);
      const geoPrefixes = {
        pianeta: ["","Pianeta ","Nuovo ","Mondo "],
        sistema: ["Sistema ","Complesso "],
        stazione: ["Stazione ","Orbita ","Nodo "],
        colonia: ["Colonia ","Insediamento "],
        nebulosa: ["Nebulosa ","Nube "],
        settore: ["Settore ","Quadrante "]
      };
      const sub = state.geoSubtype === "all" ? pick(Object.keys(geoPrefixes)) : state.geoSubtype;
      const suffix = spec.geoSuffix ? " " + pick(spec.geoSuffix) : "";
      return cleanWord(`${pick(geoPrefixes[sub] || [""])}${base}${suffix}`);
    }

    function generateOne() {
      if (state.type === "localita" && Object.hasOwn(LARGE_LABELS, state.geoSubtype)) {
        lastGeo = state.geoSubtype;
        return generateLarge(state.geoSubtype);
      }
      if (state.type === "localita" && Object.hasOwn(STRUCT_LABELS, state.geoSubtype)) {
        lastGeo = state.geoSubtype;
        return generateStructure(state.geoSubtype);
      }
      if (state.category === "reali") return generateReal();
      if (state.category === "sounding") return generateSounding();
      if (state.category === "fantasy") return generateFantasy();
      return generateScifi();
    }

    /* =====================================================================
       PERSONAGGI PROCEDURALI
       {a|b} = forma maschile|femminile
       ===================================================================== */
    const L = s => s.trim().split("\n").map(x => x.trim());
    const ROLES = {
      contemporanea: L(`medico di famiglia
        insegnante di liceo
        {restauratore|restauratrice} di mobili
        {avvocato|avvocata} d'ufficio
        {infermiere|infermiera} del turno di notte
        giornalista di cronaca locale
        titolare di un bar
        {impiegato|impiegata} dell'anagrafe
        tassista
        archivista comunale
        veterinario di campagna
        {cuoco|cuoca} in una mensa
        fotografo di matrimoni
        {bibliotecario|bibliotecaria}
        agente immobiliare
        meccanico
        {traduttore|traduttrice}
        {ispettore|ispettrice} di polizia
        musicista di strada
        {pensionato|pensionata} con troppo tempo libero
        farmacista di quartiere
        guida alpina
        {portiere|portiera} di un condominio
        perito assicurativo
        {apicoltore|apicoltrice}
        {libraio|libraia} di testi usati
        tecnico delle caldaie
        assistente sociale
        {segretario|segretaria} di uno studio notarile
        {pasticciere|pasticciera}
        autista di autobus
        {ricercatore|ricercatrice} senza contratto
        {antiquario|antiquaria}
        {sarto|sarta} su misura
        custode di un museo di provincia
        contabile di una ditta in crisi
        {allenatore|allenatrice} di una squadra giovanile
        {parrucchiere|parrucchiera}
        geometra del catasto
        {pescatore|pescatrice}
        consulente in criminologia
        {commesso|commessa} di ferramenta
        {attore|attrice} di teatro amatoriale
        speaker di una radio locale
        falegname
        interprete di tribunale
        vivaista
        {becchino|becchina}
        {postino|postina}
        {sindaco|sindaca} di un paese di poche anime
        {enologo|enologa}
        {investigatore privato|investigatrice privata}
        {redattore|redattrice} di una piccola casa editrice
        {vigile|vigilessa} del fuoco
        barista in stazione
        {orologiaio|orologiaia}
        {magazziniere|magazziniera}
        {psicologo|psicologa} scolastico
        {grafico|grafica} impaginatore
        {guardiano|guardiana} notturno di un cantiere`),
      medievale: L(`speziale
        copista in un monastero
        {fabbro|fabbra} di paese
        {mercante|mercantessa} di stoffe
        {cavaliere|dama} senza terre
        cerusico di villaggio
        {giullare|giullaressa}
        {oste|ostessa}
        {guardiano|guardiana} delle porte
        {falconiere|falconiera}
        {pellegrino|pellegrina} di ritorno
        {notaio|notaia} di provincia
        {arciere|arciera} di ventura
        {tessitore|tessitrice}
        {esattore|esattrice} delle gabelle
        {pastore|pastora} transumante
        {miniatore|miniatrice}
        {barcaiolo|barcaiola}
        {servitore|serva} di una casata decaduta
        erborista
        {mugnaio|mugnaia}
        {conciatore|conciatrice} di pelli
        {banditore|banditrice} comunale
        liutaio
        {menestrello|menestrella}
        {vetraio|vetraia}
        {carbonaio|carbonaia}
        cambiavalute
        {scalpellino|scalpellina} di cattedrale
        {balestriere|balestriera}
        {stalliere|stalliera}
        {fornaio|fornaia}
        {tintore|tintrice}
        {monaco|monaca} fuori dal convento
        {scrivano|scrivana} per analfabeti
        {cacciatore|cacciatrice} di frodo
        {siniscalco|siniscalca} di un castello minore
        {becchino|becchina}
        {maniscalco|maniscalca}
        {vasaio|vasaia}
        {araldo|aralda}
        {cordaio|cordaia}
        ambulante di reliquie dubbie
        podestà di un borgo
        {capitano|capitana} delle guardie
        {armaiolo|armaiola}
        {birraio|birraia}
        {guaritore|guaritrice} di campagna
        {studente|studentessa} di diritto senza mezzi
        {marinaio|marinaia} di una galea
        {ricamatore|ricamatrice}
        {pergamenaio|pergamenaia}
        sensale di matrimoni
        {campanaro|campanara}
        {salinaro|salinara}
        {boscaiolo|boscaiola}
        {cartaio|cartaia}
        {suonatore|suonatrice} di cornamusa
        {castellano|castellana} in assenza del signore
        {traghettatore|traghettatrice} di confine`),
      fantasy: L(`{cacciatore|cacciatrice} di reliquie
        {mago|maga} senza licenza
        guida dei valichi
        guardia di carovana
        alchimista
        {sacerdote|sacerdotessa} di un culto minore
        {ladro|ladra} su commissione
        {cartografo|cartografa} delle terre selvagge
        {mercenario|mercenaria}
        cantastorie
        {domatore|domatrice} di bestie
        {forgiatore|forgiatrice} di rune
        esule di una corte
        {messaggero|messaggera} del regno
        {guaritore|guaritrice} itinerante
        custode di una biblioteca proibita
        {contrabbandiere|contrabbandiera}
        {cacciatore|cacciatrice} di taglie
        apprendista di un negromante
        {locandiere|locandiera} al confine
        interprete dei sogni per la nobiltà
        {raccoglitore|raccoglitrice} di funghi luminosi
        {guardiano|guardiana} di un portale in disuso
        {allevatore|allevatrice} di grifoni
        scriba di patti magici
        esorcista di provincia
        {cavaliere|cavaliera} di un ordine sciolto
        {druido|druidessa} di una foresta contesa
        mercante di ingredienti proibiti
        {saccheggiatore|saccheggiatrice} di tumuli
        arcanista di corte
        {navigatore|navigatrice} dei cieli
        {ambasciatore|ambasciatrice} di un popolo sotterraneo
        {orafo|orafa} di amuleti
        {indovino|indovina} da fiera
        sentinella delle mura
        {minatore|minatrice} di cristalli
        erede senza trono
        {evocatore|evocatrice} fuori esercizio
        {monaco|monaca} guerriero
        {falsario|falsaria} di sigilli magici
        {battitore|battitrice} di piste
        archivista di profezie fallite
        fabbricante di golem
        {sterminatore|sterminatrice} di parassiti arcani
        {bardo|barda} di taverna
        {tessitore|tessitrice} di incantesimi minori
        {notaio|notaia} di anime
        {pescatore|pescatrice} di relitti stregati
        {apicoltore|apicoltrice} di api fatate
        giudice itinerante
        spia di una gilda
        {scalatore|scalatrice} di torri abbandonate
        {veterano|veterana} dell'ultima guerra dei maghi
        erborista di palude
        {traghettatore|traghettatrice} del fiume nero
        custode di un drago anziano
        {rigattiere|rigattiera} di oggetti maledetti
        {paladino|paladina} in crisi di fede
        {cuoco|cuoca} di una compagnia d'avventura`),
      fantascienza: L(`pilota di cargo
        {tecnico|tecnica} dei sistemi vitali
        {medico|medica} di bordo
        {contrabbandiere|contrabbandiera}
        xenolinguista
        {minatore|minatrice} di asteroidi
        ufficiale di rotta
        {ricognitore|ricognitrice} coloniale
        {programmatore|programmatrice} di IA
        {diplomatico|diplomatica} di seconda fascia
        meccanico di droni
        {investigatore|investigatrice} di stazione
        {recuperatore|recuperatrice} di relitti
        {agronomo|agronoma} idroponico
        {soldato|soldata} in congedo
        archivista di dati
        {corriere|corriera} interplanetario
        sindacalista dei moli
        clone senza registrazione
        cronista di frontiera
        {saldatore|saldatrice} di scafi
        {controllore|controllora} del traffico orbitale
        genetista clandestino
        {cuoco|cuoca} di mensa orbitale
        {ispettore|ispettrice} doganale
        {chirurgo|chirurga} di impianti
        {cartografo|cartografa} stellare
        broker di quote d'ossigeno
        {addetto|addetta} al riciclo dell'acqua
        {cacciatore|cacciatrice} di taglie
        {predicatore|predicatrice} di una setta cosmica
        {astrobiologo|astrobiologa}
        guardia di una compagnia mineraria
        hacker di reti chiuse
        {terraformatore|terraformatrice}
        barista di un bar di attracco
        pilota di mech da cantiere
        {notaio|notaia} di concessioni planetarie
        {falsario|falsaria} di identità
        {istruttore|istruttrice} di volo
        custode di capsule criogeniche
        {negoziatore|negoziatrice} di ostaggi
        {ingegnere|ingegnera} dei reattori
        {raccoglitore|raccoglitrice} di rottami
        {psicologo|psicologa} per equipaggi a lungo raggio
        giudice di un avamposto
        {sensitivo|sensitiva} al servizio della flotta
        {allevatore|allevatrice} di alghe
        interprete presso una specie aliena
        {sabotatore|sabotatrice} pentito
        {quartiermastro|quartiermastra}
        {esploratore|esploratrice} di rovine aliene
        {operaio|operaia} delle cupole
        analista di segnali
        {ambasciatore|ambasciatrice} senza credenziali
        autista di rover
        {infermiere|infermiera} di quarantena
        mercante di ricordi registrati
        {capitano|capitana} di un rimorchiatore
        {manutentore|manutentrice} di satelliti`)
    };
    const HUMAN_LOOKS = L(`corporatura esile, capelli corti e neri
      corporatura robusta, capelli brizzolati
      alta statura, capelli rossi raccolti
      bassa statura, occhi chiarissimi
      fisico asciutto, testa rasata
      spalle larghe, mani grandi
      portamento rigido, capelli sempre in ordine
      figura minuta, capelli arruffati
      andatura lenta, occhiaie profonde
      lineamenti marcati, sguardo mobile
      lentiggini fitte, capelli color rame
      viso tondo, sopracciglia folte
      naso aquilino, mento sporgente
      capelli bianchi prima del tempo
      occhi di due colori diversi
      pelle scura, voce profonda
      carnagione pallida, polsi sottili
      una lunga treccia grigia
      riccioli fitti e ingovernabili
      stempiatura evidente, baffi curati
      collo lungo, gesti ampi
      schiena leggermente curva, occhiali spessi
      denti irregolari, risata rumorosa
      zigomi alti, labbra sottili
      mani nodose, passo svelto
      un neo vistoso sulla guancia
      capelli lisci che cadono sugli occhi
      fisico da contadino, pelle cotta dal sole
      figura slanciata, abiti sempre troppo larghi
      viso scavato, sguardo fermo
      orecchie a sventola nascoste dai capelli
      mascella squadrata, naso rotto e mal ricomposto
      palpebre pesanti, aria assonnata
      corpo morbido, mani curatissime
      capelli tinti con la ricrescita in vista
      una cicatrice che divide un sopracciglio
      statura media, faccia che si dimentica
      occhi scuri e molto distanti
      fronte alta, attaccatura a punta
      voce roca, dita ingiallite
      gambe lunghe, andatura dinoccolata
      braccia muscolose, tatuaggio sbiadito
      sorriso con una fessura tra gli incisivi
      pelle segnata da un vecchio vaiolo
      capelli neri con una ciocca bianca
      corporatura massiccia, movimenti delicati
      lineamenti fanciulleschi a dispetto dell'età
      rughe profonde intorno agli occhi
      nuca rasata e ciuffo lungo
      portamento da ballerino
      spalle cadenti, sguardo basso
      barba o capelli intrecciati con filo colorato
      occhi verdi, ciglia quasi bianche
      un dito mancante alla mano sinistra
      gote sempre arrossate
      profilo netto, orecchino a un solo lobo
      fisico nervoso, unghie mangiate
      volto asimmetrico dopo una vecchia frattura
      capigliatura imponente, statura ridotta
      passo pesante, respiro corto`);
    const RACE_LOOKS = {
      orchi: ["zanne limate, pelle grigioverde", "cicatrici rituali sulle braccia", "una zanna spezzata", "collo taurino, voce di petto", "pelle color muschio, occhi gialli", "cranio tatuato", "anelli di ferro alle orecchie", "mascella sporgente, sguardo paziente", "mani enormi e callose", "criniera nera legata con cuoio", "naso schiacciato, fiuto finissimo", "pelle cinerina segnata da ustioni"],
      elfi: ["orecchie affilate, capelli d'argento", "movimenti senza rumore", "occhi color ambra", "mani lunghe e sottili", "capelli color foglia secca", "pupille che riflettono la luce", "pelle di un pallore azzurrino", "voce che pare cantare", "statura altissima, ossa leggere", "trecce intrecciate a fili d'oro", "un orecchio mutilato", "tatuaggi vegetali sulle tempie"],
      elementali: ["pelle tiepida che fuma sotto la pioggia", "capelli mossi da un vento che non c'è", "venature minerali sul viso", "occhi liquidi e senza pupilla", "impronte umide a ogni passo", "scintille quando perde la calma", "brina sulle ciglia", "pelle crepata come argilla", "odore di aria dopo il temporale", "voce che gorgoglia", "braci accese sotto le unghie", "ombra che ondeggia da sola"],
      nani: ["barba o trecce ornate di anelli", "avambracci segnati dalle scottature", "bassa statura, spalle enormi", "occhi abituati al buio", "naso rosso e voce tonante", "una ciocca bruciata dalla forgia", "rune tatuate sulle nocche", "capelli color ruggine", "polvere di pietra nelle rughe", "gambe corte e passo instancabile", "un dente d'oro", "sopracciglia che coprono gli occhi"],
      draghi: ["scaglie ramate sul collo", "pupille verticali", "corna corte rivolte all'indietro", "respiro che odora di zolfo", "cresta che si solleva con l'ira", "scaglie nere dai riflessi verdi", "artigli smussati per cortesia", "coda lunga e inquieta", "un corno scheggiato", "pelle bronzea calda al tatto", "muso allungato e narici larghe", "resti di ali atrofizzate"],
      fate: ["ali membranose tenute nascoste", "statura di un bambino, sguardo antico", "polline tra i capelli", "denti piccoli e appuntiti", "antenne sottili come ciglia", "pelle che cambia tono con le stagioni", "occhi neri e lucidi", "un'ala strappata", "piedi che non lasciano tracce", "capelli simili a erba", "odore di fiori appassiti", "dita con una falange in più"],
      tiefling: ["corna ricurve", "coda nervosa", "pelle color vinaccia", "occhi senza bianco", "corna limate fino alla radice", "pelle blu notte", "canini sporgenti", "simboli che affiorano sul petto", "occhi color brace", "un solo corno intero", "lieve odore di cenere", "unghie nere e dure"],
      insettiformi: ["carapace verde scuro", "antenne sempre in movimento", "quattro arti superiori", "occhi composti", "mandibole che ticchettano", "elitre con riflessi metallici", "un'antenna amputata", "guscio inciso con segni di casta", "zampe sottili a tre giunture", "carapace pallido dopo una muta", "traduttore vocale agganciato al torace", "peluria sensoriale sugli avambracci"],
      rettiliani: ["scaglie color sabbia", "palpebra trasparente", "coda pesante", "lingua biforcuta", "cresta dorsale dipinta", "scaglie a bande gialle", "artigli incapsulati in ditali", "gola che si gonfia prima di parlare", "coda ricresciuta più chiara", "pupille a fessura", "mantello termico sempre addosso", "placche cornee sulla fronte"],
      sintetici: ["telaio in ceramica bianca", "giunture a vista", "volto proiettato su uno schermo", "involucro di seconda mano con matricola abrasa", "pelle sintetica scollata sul polso", "un sensore ottico sostituito", "voce da altoparlante militare", "carrozzeria da cantiere ridipinta", "dita intercambiabili", "ronzio di ventole sotto sforzo", "corpo da intrattenimento fuori produzione", "cavi fissati con nastro isolante"],
      energetici: ["corpo racchiuso in una tuta di contenimento", "luce che cambia colore con l'attenzione", "contorni instabili", "crepitio statico quando si avvicina", "nucleo visibile attraverso il casco", "scia luminosa che persiste", "voce trasmessa via radio", "forma vagamente umana per cortesia", "bagliore che cala con la stanchezza", "campo che solleva i capelli altrui", "anelli di contenimento ai polsi", "pulsazioni regolari come un respiro"],
      acquatici: ["branchie ai lati del collo", "respiratore sempre addosso", "pelle lucida e fredda", "dita palmate", "occhi grandi senza palpebre", "barbigli intorno alla bocca", "pinne ornate da anelli", "bioluminescenza lungo le guance", "casco colmo d'acqua", "pelle maculata che cambia colore", "una branchia cicatrizzata", "voce a schiocchi e tradotta"],
      silicei: ["pelle a lastre, come ardesia", "passo che fa vibrare il pavimento", "cristalli che affiorano dalle spalle", "voce di pietre smosse", "venature di quarzo sul volto", "una crepa riempita di resina", "occhi come ossidiana", "polvere che cade a ogni gesto", "superficie levigata con vanità", "licheni su un fianco", "calore che resta dove siede", "mani a tre dita di basalto"]
    };
    const DETAILS = L(`si mordicchia il labbro quando ascolta
      porta un anello che non toglie mai
      ha una bruciatura sul dorso della mano
      annota tutto su un taccuino consunto
      zoppica leggermente col freddo
      conta gli oggetti senza accorgersene
      indossa sempre qualcosa di rosso
      ha un odore persistente di tabacco e chiodi di garofano
      tiene le spalle contro il muro
      sorride solo con metà bocca
      ripara le cose altrui senza chiedere
      ha le unghie sporche d'inchiostro
      dimentica i nomi, mai i volti
      porta in tasca una chiave di cui non parla
      mangia in piedi
      si scusa anche quando non serve
      tamburella con le dita quando aspetta
      conserva lo spago e la carta dei pacchi
      si liscia la manica prima di rispondere
      dorme pochissimo e lo fa vedere
      saluta prima gli animali e poi le persone
      porta sempre un coltellino da tasca
      ha la giacca rammendata con filo di un altro colore
      annusa il cibo prima di assaggiarlo
      si siede solo di fronte alla porta
      fischietta quando mente
      ha un tic alla palpebra sinistra
      dà soprannomi a tutti
      ripete l'ultima parola di chi parla
      controlla due volte ogni serratura
      tiene una monetina tra le dita
      non guarda mai negli specchi
      arrotola le maniche anche d'inverno
      porta addosso un fazzoletto ricamato da un'altra mano
      mastica radice di liquirizia
      si tocca una cicatrice mentre pensa
      parla con le piante
      ha sempre le tasche piene di briciole per gli uccelli
      si toglie le scarpe appena può
      corregge la pronuncia altrui
      non accetta mai il primo bicchiere
      piega con cura ogni pezzo di carta
      ride nei momenti sbagliati
      arriva sempre in anticipo
      arriva sempre in ritardo con una scusa nuova
      porta guanti anche a tavola
      tiene i conti a voce bassa
      ha un callo vistoso sul dito medio
      si pettina con le mani
      non volta mai le spalle a un cane
      ha un amuleto cucito nella fodera
      scarabocchia spirali sui margini
      lucida gli stivali ogni sera
      tira su col naso prima di una cattiva notizia
      conserva un biglietto ormai illeggibile
      si morde le pellicine
      cammina rasente ai muri
      lascia sempre l'ultimo boccone
      canticchia la stessa melodia di tre note
      ha il sonno leggerissimo
      non sa stare senza qualcosa da sbucciare
      stringe le mani troppo forte
      evita di dire il proprio nome
      si fa il nodo al fazzoletto per ricordare
      porta due orologi, uno fermo
      ha un odore di sapone da bucato
      beve solo acqua tiepida
      si gratta la nuca davanti a un complimento
      tiene un sasso liscio in tasca
      osserva le scarpe di chi incontra
      chiude gli occhi per ascoltare meglio
      lascia a metà ogni libro
      sposta gli oggetti finché sono allineati
      porta un ramoscello all'occhiello
      parla nel sonno
      controlla il cielo prima di ogni decisione
      ha una tosse secca che nega
      regala cose di poco valore a chiunque
      non riesce a buttare via le scarpe vecchie
      si presenta con un nome leggermente diverso ogni volta`);
    const DESIRES = L(`Riscattare la casa di famiglia
      Trovare chi ha tradito un vecchio amico
      Ottenere il riconoscimento di un maestro
      Andarsene e non tornare
      Saldare un debito prima che venga riscosso
      Scoprire la verità sulla propria nascita
      Proteggere una persona che non vuole protezione
      Riprendersi il posto che qualcun altro ha occupato
      Portare a termine l'opera incompiuta di un altro
      Vivere in pace senza che nessuno faccia domande
      Vincere una volta contro chi ha sempre vinto
      Recuperare un oggetto venduto per necessità
      Far riaprire un caso chiuso troppo in fretta
      Mettere insieme il denaro per un viaggio di sola andata
      Ritrovare una persona scomparsa
      Diventare indispensabile per qualcuno
      Restituire un nome a una tomba senza nome
      Aprire una bottega tutta propria
      Impedire un matrimonio combinato
      Ricucire il rapporto con un fratello
      Dimostrare che un'accusa di famiglia era falsa
      Vedere il mare almeno una volta
      Entrare in un ambiente che ha sempre chiuso la porta
      Distruggere un documento compromettente
      Mettere le mani su quel documento prima degli altri
      Ottenere la guida del proprio gruppo
      Liberare qualcuno rinchiuso ingiustamente
      Trovare una cura per una persona cara
      Tornare al paese da vincitore
      Cancellare il proprio passato
      Scrivere il resoconto di ciò che è accaduto davvero
      Far pagare chi ha chiuso gli occhi
      Conquistare la stima di un genitore
      Salvare un luogo dalla demolizione
      Riportare a casa le spoglie di un compagno
      Sapere chi manda le lettere anonime
      Imparare il mestiere che gli altri dicono precluso
      Avere un figlio o un allievo a cui lasciare qualcosa
      Mantenere una promessa fatta a chi non c'è più
      Sparire per qualche mese senza conseguenze
      Comprare la libertà di un'altra persona
      Ottenere una confessione
      Riparare un errore che ha rovinato un estraneo
      Essere ricordato per una cosa sola e buona
      Trovare il coraggio di dichiararsi
      Impadronirsi di un segreto di bottega
      Fondare una comunità lontano da tutto
      Tenere unita una famiglia che si sfalda
      Sottrarsi a un giuramento
      Battere il record di un antenato
      Riavere indietro anni di lettere
      Convincere il consiglio a cambiare una legge
      Scoprire dove finisce il denaro
      Difendere un animale o una bestia che tutti vogliono abbattere
      Completare una mappa rimasta a metà
      Trovare un successore per potersi ritirare
      Far tornare in patria un esule
      Mettere al sicuro un archivio
      Ottenere udienza da chi comanda
      Organizzare una festa che il paese ricordi
      Smascherare un benefattore
      Guadagnarsi un posto a una tavola precisa
      Ricostruire ciò che il fuoco ha distrutto
      Portare un messaggio che nessuno vuole consegnare
      Cambiare nome e ricominciare altrove
      Vendere tutto e saldare ogni conto
      Far studiare una sorella minore
      Trovare un testimone che tace da anni
      Riaprire una strada chiusa da una faida
      Sottrarre un'eredità a chi la sperpererebbe
      Capire perché un amico ha smesso di scrivere
      Esibirsi davanti a un pubblico vero
      Catturare la creatura che ha devastato i campi
      Ottenere il perdono senza doverlo chiedere
      Lasciare il servizio con onore
      Impedire che una verità venga a galla
      Ritrovare la melodia sentita da piccolo
      Dare sepoltura a un nemico
      Scalare una vetta che ha ucciso altri
      Rivedere una persona prima che parta`);
    // Parti componibili, divise in gruppi: le estrazioni di una frase restano nello stesso gruppo.
    const P = s => s.trim().split("|").map(x => x.trim());

    /* Desideri: [azioni, oggetti, vincoli] */
    const WANTS = [
      [P("Ritrovare|Proteggere|Riconciliarsi con|Portare in salvo|Rintracciare|Rivedere|Aiutare|Convincere a tornare|Difendere|Riportare a casa|Chiedere perdono a|Dire la verità a"),
       P("un fratello|una sorella|chi l'ha cresciuto|un'amicizia perduta|il primo amore|chi porta il suo stesso cognome|un vecchio socio|la persona che gli ha insegnato il mestiere|chi ha lasciato il paese senza salutare|un parente emigrato|chi divideva con lui il banco di scuola|chi un tempo gli ha salvato la vita"),
       P("prima che sia troppo tardi|senza riaprire vecchie liti|anche a costo di perdere il lavoro|prima dell'inverno|contro il parere di tutti|senza chiedere favori|prima della prossima festa del paese|senza far parlare il vicinato|anche a costo di rimangiarsi un giuramento|senza spendere i risparmi di una vita|finché la salute lo permette|senza coinvolgere la legge")],
      [P("Recuperare|Ritrovare|Restituire|Mettere al sicuro|Sottrarre alla vendita|Ricomprare|Far autenticare|Rintracciare|Portare a casa|Riavere|Consegnare a chi spetta|Salvare dalla distruzione"),
       P("un registro di famiglia|un anello con sigillo|una mappa disegnata da un antenato|un pacco di lettere|un ritratto di famiglia|uno strumento musicale appartenuto a un nonno|un testamento|una chiave antica|un quaderno di formule|un'arma di famiglia|un orologio da tasca|un album di disegni"),
       P("senza destare sospetti|prima che lo faccia un rivale|senza lasciare tracce|senza coinvolgere la legge|senza che la famiglia lo sappia|anche a costo di indebitarsi|prima che sia troppo tardi|senza rivelarne il valore|contro il parere di tutti|prima dell'inverno|senza chiedere aiuto a nessuno|anche a costo di mentire a un amico")],
      [P("Salvare dall'abbandono|Riaprire|Comprare|Difendere|Restaurare|Riavere|Rivedere com'era|Riscattare|Far rivivere|Tenere in piedi|Lasciare in buone mani|Prendere in gestione"),
       P("la casa dell'infanzia|la bottega di famiglia|un podere conteso|un teatro chiuso|un vecchio mulino|un'osteria in rovina|un rifugio di montagna|la scuola del quartiere|un molo abbandonato|un giardino murato|una cappella dimenticata|un forno in disuso"),
       P("prima che sia troppo tardi|anche a costo di indebitarsi|contro il parere della famiglia|senza chiedere favori ai potenti|prima dell'inverno|con le sole proprie forze|senza scendere a patti con un rivale|entro la scadenza fissata dai creditori|a costo di rinunciare a un incarico sicuro|senza vendere altro di famiglia|nonostante una faida aperta|prima che il consiglio decida altrimenti")],
      [P("Scoprire|Far conoscere|Documentare|Dimostrare|Mettere per iscritto|Ricostruire|Portare davanti a un giudice|Chiarire|Provare|Svelare|Raccontare|Accertare"),
       P("la verità su un incendio|l'origine di un patrimonio|il nome di chi ha tradito|le cause di un crollo|il contenuto di un archivio sigillato|la sorte di una spedizione|il vero autore di un'opera|ciò che accadde in una notte di festa|una parentela taciuta|l'innocenza di un condannato|la fine di un disperso|il motivo di un'antica faida"),
       P("prima che muoia l'ultimo testimone|senza esporsi in prima persona|anche a costo della propria reputazione|senza mettere in pericolo la famiglia|prima che le carte spariscano|contro il volere di chi comanda|senza farsi notare|anche a costo di rompere un'amicizia|senza dover mentire|prima che il paese dimentichi|senza pagare informatori|entro l'anno")],
      [P("Ottenere|Riconquistare|Meritare|Strappare a un rivale|Conservare|Conquistare|Difendere|Guadagnarsi|Assicurarsi|Recuperare|Farsi affidare|Non perdere"),
       P("un seggio nel consiglio|la guida del proprio gruppo|la fiducia del paese|il titolo di maestro nel mestiere|un'eredità contesa|il favore di un potente|un incarico lontano da casa|l'ultima parola in famiglia|il rispetto dei colleghi|un posto accanto a chi comanda|la gestione della cassa comune|un riconoscimento pubblico"),
       P("senza comprare nessuno|prima che scelgano qualcun altro|senza tradire chi l'ha aiutato|anche a costo di restare senza amici|senza adulare|prima della prossima assemblea|senza mettere in mezzo la famiglia|nonostante una vecchia macchia sul nome|senza scendere a compromessi|anche a costo di farsi dei nemici|prima che sia troppo tardi|senza ricorrere all'inganno")]
    ];

    /* Voce, per temperamento: [ritmo, lessico, comportamento] */
    const VOICE = [
      // laconico
      [P("Frasi brevi|Lunghe pause prima di rispondere|Voce bassa|Cadenza lenta|Tono piatto|Voce roca|Poche parole, ben staccate|Risponde a monosillabi|Parla solo quando serve|Scandisce le sillabe|Voce secca|Silenzi che mettono a disagio|Parla piano, senza gesti|Frasi senza aggettivi|Attacca tardi e finisce presto"),
       P("usa termini concreti, di mestiere|evita ogni superlativo|preferisce i verbi agli aggettivi|risponde «vediamo» a quasi tutto|cita numeri al posto di opinioni|chiama le cose col nome più semplice|sostituisce le frasi con un'alzata di spalle|non ripete mai quello che ha detto|usa un solo intercalare, «appunto»|salta i saluti|parla al presente anche del passato|chiama tutti per cognome|non fa domande personali|misura i complimenti col contagocce|chiude i discorsi con «basta così»"),
       P("Sotto pressione tace e fissa l'interlocutore.|Sotto pressione risponde con una sola parola.|Sotto pressione si mette a fare qualcosa con le mani.|Quando si arrabbia scandisce ogni parola.|Quando si arrabbia abbassa ancora la voce.|Quando è in confidenza parla per frasi intere.|Quando è in confidenza si lascia andare a un'ironia secca.|Davanti a chi stima perde anche le poche parole.|Se ha paura diventa brusco.|Se mente guarda altrove.|Se mente aggiunge un dettaglio di troppo.|Davanti a un'autorità dice solo il necessario.|Se interrogato due volte, se ne va.|Il dolore lo rende pratico.|La commozione si sente solo da una pausa più lunga.")],
      // loquace
      [P("Parla in fretta|Periodi lunghissimi|Parla a raffiche|Voce squillante|Volume sempre alto|Attacca prima che l'altro finisca|Lascia le frasi a metà per iniziarne altre|Cadenza cantilenante|Parla con le mani quanto con la voce|Frasi piene di incisi|Ride mentre parla|Alza il tono a fine frase|Non riprende mai fiato|Parte da lontano per arrivare al punto|Commenta ad alta voce ciò che fa"),
       P("racconta un aneddoto per ogni argomento|cita proverbi, spesso sbagliati|usa diminutivi per tutto|esagera ogni quantità|pesca metafore dalla cucina|pesca metafore dal mare|cita sempre ciò che diceva una nonna|dà consigli non richiesti|fa domande e si risponde da solo|mescola parole di un'altra lingua|inventa soprannomi all'istante|riferisce dialoghi imitando le voci|aggiunge «non so se mi spiego»|torna sempre su un vecchio torto|divaga sui parenti di chiunque"),
       P("Sotto pressione parla di tutt'altro.|Sotto pressione ripete la domanda ricevuta.|Sotto pressione la parlantina accelera fino a confondersi.|Quando si arrabbia impreca per santi inventati.|Quando si arrabbia elenca torti vecchi di anni.|Quando è in confidenza abbassa la voce e rallenta.|Quando è in confidenza confessa più del dovuto.|Davanti a chi stima si impappina.|Se ha paura scherza.|Se mente moltiplica i dettagli.|Se mente giura sui propri parenti.|Davanti a un'autorità non riesce a stare zitto.|Il silenzio altrui lo spinge a riempirlo.|Il dolore è l'unica cosa che lo ammutolisce.|La commozione lo porta a ridere troppo forte.")],
      // cerimonioso
      [P("Voce impostata, da palcoscenico|Dizione accurata|Periodi ben costruiti|Cadenza solenne|Frasi misurate|Voce vellutata|Parla come chi legge un verbale|Pausa studiata prima di ogni conclusione|Sintassi ricercata|Tono cortese e distante|Gesti ampi e lenti|Voce ferma, mai sopra il necessario|Attende sempre il proprio turno|Apre ogni discorso con una premessa|Chiude ogni frase senza lasciare sospesi"),
       P("dà del voi o del lei a chiunque|usa titoli anche quando non servono|sceglie parole difficili, a volte fuori posto|elenca per punti: primo, secondo, terzo|dice «noi» anche quando è da solo|cita massime antiche|non pronuncia mai un «no» diretto|usa perifrasi al posto dei nomi propri|corregge la grammatica altrui|preferisce le formule di rito|ringrazia anche per le offese|chiede permesso prima di obiettare|definisce con pignolezza ogni termine|è pignolo su date e cifre|attribuisce ogni parere a «taluni»"),
       P("Sotto pressione il lessico ricercato cede.|Sotto pressione torna all'inflessione della terra d'origine.|Sotto pressione si aggrappa alle formalità.|Quando si arrabbia usa una cortesia che sa di minaccia.|Quando si arrabbia passa di colpo al tu.|Quando è in confidenza si concede un dialetto stretto.|Quando è in confidenza lascia cadere i titoli.|Davanti a chi stima diventa quasi balbettante.|Se ha paura moltiplica le premesse.|Se mente diventa ancora più preciso.|Se mente invoca il proprio onore.|Davanti a un'autorità recita una deferenza perfetta.|Contraddetto, ricomincia il ragionamento da capo.|Il dolore lo rende telegrafico.|La commozione gli incrina la dizione.")],
      // sfuggente
      [P("Sussurra le cose importanti|Frasi che restano aperte|Voce nasale|Tono leggero, quasi distratto|Parla guardando altrove|Cadenza irregolare|Borbotta tra sé|Voce sottile|Risponde dopo aver controllato chi ascolta|Parla coprendosi la bocca|Cambia argomento a metà frase|Tono sempre un po' ironico|Frasi prudenti|Voce che si spegne sulle ultime parole|Sorride prima di dire qualcosa di sgradevole"),
       P("risponde a una domanda con un'altra|usa molti «forse» e «pare»|riferisce opinioni altrui invece delle proprie|evita la parola «io»|allude senza nominare|minimizza qualunque disgrazia|conclude con «ma cosa ne so»|usa doppi sensi|promette di spiegare un'altra volta|chiama ogni faccenda «quella cosa»|dà ragione a tutti, uno alla volta|sposta il discorso sull'interlocutore|intercala con «ecco»|usa il condizionale anche per i fatti certi|lascia che siano gli altri a tirare le somme"),
       P("Sotto pressione trova una scusa per uscire.|Sotto pressione risponde con una battuta.|Sotto pressione parla di sé in terza persona.|Quando si arrabbia diventa improvvisamente chiarissimo.|Quando si arrabbia usa il sarcasmo.|Quando è in confidenza l'ironia sparisce.|Quando è in confidenza fa una domanda diretta, una sola.|Davanti a chi stima prova a essere sincero e si confonde.|Se ha paura acconsente a tutto.|Se mente è insolitamente sicuro di sé.|Se mente sorride troppo.|Davanti a un'autorità si finge più ingenuo di quanto sia.|Messo alle strette, rovescia l'accusa.|Il dolore lo rende irreperibile.|La commozione lo spinge a congedarsi in fretta.")]
    ];

    /* Difetto|bisogno|arco, per tema: [terne, inneschi] */
    const THEMES = [
      // legami e fiducia
      [L(`Orgoglio: rifiuta ogni aiuto|Accettare di dipendere da qualcuno|Dall'autosufficienza ostentata alla richiesta esplicita di aiuto.
        Diffida di chiunque sia gentile|Concedere fiducia senza garanzie|Dal sospetto a un affidamento rischioso.
        Fugge appena un legame si fa serio|Restare|Da una partenza già preparata alla scelta di non usarla.
        Gelosia verso chi ha talento|Gioire del successo altrui|Dal sabotaggio silenzioso a un aiuto dato senza compenso.
        Cinismo ostentato|Ammettere che qualcosa conta|Dallo scherno a una causa difesa in prima persona.
        Segretezza ossessiva|Condividere il peso|Dal silenzio a un segreto affidato alla persona meno ovvia.
        Sarcasmo che ferisce|Chiedere scusa senza battute|Dalla frecciata a una frase semplice.
        Iperprotettività|Lasciar crescere|Dal divieto alla benedizione di una partenza.
        Invadenza|Rispettare i confini|Dalle domande insistenti alla pazienza.
        Freddezza calcolatrice|Lasciarsi toccare|Dal bilancio dei vantaggi a un gesto in perdita.
        Bisogno di salvare chiunque|Riconoscere chi non vuole essere salvato|Dall'intervento a forza all'ascolto.
        Cerca l'approvazione di tutti|Tollerare di dispiacere|Dall'adulazione a un no pronunciato davanti a tutti.
        Incapacità di chiedere|Dire di cosa ha bisogno|Dalle allusioni a una domanda diretta.
        Nostalgia che impedisce di vivere|Abitare il presente|Dai ricordi custoditi a un oggetto del passato ceduto.
        Ingenuità ostinata|Guardare il male senza diventare cinico|Dalla fiducia a occhi chiusi a una fiducia scelta.`),
       L(`Tutto comincia con il ritorno di un vecchio amico.
        L'innesco è una richiesta d'aiuto nella notte.
        Tutto comincia quando qualcuno bussa e chiede ospitalità.
        L'innesco è un matrimonio a cui non può mancare.
        Tutto comincia con una convivenza forzata.
        L'innesco è la malattia di una persona vicina.
        Tutto comincia con una notte bloccati nello stesso riparo.
        L'innesco è l'arrivo di un allievo ostinato.
        Tutto comincia con una lettera di chi non scriveva da anni.
        L'innesco è un tradimento subìto da una terza persona.
        Tutto comincia con l'affidamento temporaneo di un bambino.
        L'innesco è la partenza annunciata di chi dava per scontato.
        Tutto comincia con un lavoro che richiede un compagno.
        L'innesco è un favore ricevuto senza averlo chiesto.
        Tutto comincia con un funerale che riunisce tutti.`)],
      // potere e ambizione
      [L(`Vuole controllare tutto|Lasciare che gli altri sbaglino|Dal comando minuzioso alla delega nel momento decisivo.
        Crede di avere sempre ragione|Ascoltare chi disprezza|Da una certezza incrollabile a un errore ammesso in pubblico.
        Disprezzo per la debolezza|Riconoscere la propria|Dal giudizio severo alla cura di chi non ce la fa.
        Vanità|Essere utile senza pubblico|Dalla ricerca di applausi a un merito lasciato ad altri.
        Opportunismo|Scegliere una parte|Dal doppio gioco a una fedeltà che costa.
        Ambizione che calpesta gli altri|Vedere le persone e non i gradini|Dalla scalata a una rinuncia per salvare un rivale.
        Arroganza da esperto|Tornare a imparare|Dalla lezione impartita a una lezione ricevuta.
        Desiderio di piacere al più forte|Stare con chi perde|Dalla corte al potente a una sedia accanto agli sconfitti.
        Spirito di competizione|Collaborare|Dalla gara a un risultato firmato in due.
        Protagonismo|Fare spazio|Dal centro della scena al ruolo di spalla.
        Testardaggine|Cambiare strada in tempo|Dall'insistenza a oltranza a un piano abbandonato.
        Spende e promette oltre le proprie possibilità|Accettare un limite|Da una promessa impossibile a una più piccola, mantenuta.
        Avarizia nata dalla miseria|Capire che cosa vale più della sicurezza|Dal conto di ogni moneta a una spesa senza ritorno.
        Rigidità sulle regole|Capire quando la regola fa danno|Dall'applicazione letterale a un'eccezione assunta in proprio.
        Idealismo intransigente|Accettare un compromesso onesto|Dal tutto o niente a un accordo imperfetto.`),
       L(`Tutto comincia con una promozione non voluta.
        L'innesco è la nomina di un rivale.
        Tutto comincia con un'eredità inattesa da amministrare.
        L'innesco è una scommessa accettata per orgoglio.
        Tutto comincia con un incarico da guidare senza esperienza.
        L'innesco è una sconfitta davanti a tutti.
        Tutto comincia con l'arrivo di un concorrente più giovane.
        L'innesco è la convocazione davanti a chi comanda.
        Tutto comincia con un affare troppo conveniente.
        L'innesco è il crollo di un protettore.
        Tutto comincia con un'elezione o una successione.
        L'innesco è un errore commesso da un sottoposto.
        Tutto comincia con una commissione prestigiosa.
        L'innesco è un raccolto, un affare o un'impresa andata a male.
        Tutto comincia con la richiesta di un alleato scomodo.`)],
      // paura e responsabilità
      [L(`Evita ogni responsabilità|Rispondere di qualcuno|Dall'ironia difensiva a un impegno mantenuto.
        Ha paura di non valere nulla|Smettere di misurarsi sugli altri|Dall'emulazione a una soluzione trovata con i propri mezzi.
        Rimanda ogni decisione|Agire con informazioni incomplete|Dall'attesa prudente a una scelta presa in pochi istanti.
        Impulsività violenta|Fermarsi prima del colpo|Da una rissa per nulla a una provocazione lasciata cadere.
        Paura del giudizio|Esporsi|Dall'anonimato a una firma sotto le proprie parole.
        Pigrizia ingegnosa|Finire ciò che inizia|Dalle scorciatoie a una fatica portata fino in fondo.
        Rassegnazione|Ricominciare a pretendere|Dal va bene così a una prima richiesta.
        Superstizione|Assumersi il rischio delle proprie scelte|Dai presagi a una decisione presa contro di essi.
        Vigliaccheria confessata solo a sé|Restare quando fa paura|Dalla fuga a un posto tenuto fino all'alba.
        Perfezionismo|Consegnare qualcosa di imperfetto|Dal lavoro mai finito a un'opera mostrata così com'è.
        Tendenza a sparire nei momenti critici|Essere presente|Da un'assenza imperdonabile a una veglia.
        Diffidenza verso il nuovo|Accettare che il mondo cambi|Dal rifiuto a un primo uso, di malavoglia.
        Disillusione|Ritentare|Da un abbandono definitivo a un secondo tentativo.
        Dipendenza dal parere di un familiare|Scegliere da sé|Dal chiedere permesso al comunicare una decisione.
        Timore di somigliare a un genitore|Accettarne un tratto|Dal rifiuto a un gesto identico compiuto senza vergogna.`),
       L(`Tutto comincia con un incidente di cui è testimone.
        L'innesco è la scomparsa di chi decideva per tutti.
        Tutto comincia con un viaggio obbligato.
        L'innesco è un pericolo che non si può delegare.
        Tutto comincia con la custodia di qualcosa di fragile.
        L'innesco è una scadenza che non ammette rinvii.
        Tutto comincia con la scomparsa di un animale o di un compagno.
        L'innesco è un licenziamento o un congedo.
        Tutto comincia con un'offerta che richiede di partire.
        L'innesco è un incendio, un'alluvione o una carestia.
        Tutto comincia con un nome estratto a sorte.
        L'innesco è una casa da svuotare in pochi giorni.
        Tutto comincia con una sfida lanciata in pubblico.
        L'innesco è l'assenza improvvisa di un superiore.
        Tutto comincia con un apprendista da formare.`)],
      // verità e coscienza
      [L(`Mente per evitare i conflitti|Sostenere una verità sgradita|Dalle mezze frasi a una confessione che costa un legame.
        Coltiva un rancore antico|Separare la giustizia dalla vendetta|Dalla caccia a un colpevole alla rinuncia a punirlo di persona.
        Si sacrifica per non dover scegliere|Riconoscere i propri desideri|Dal servire gli altri a una richiesta per sé.
        Obbedisce senza discutere|Formarsi un giudizio proprio|Dall'esecuzione degli ordini al primo rifiuto.
        Fede cieca in un mentore|Vederne i difetti|Dalla devozione al distacco senza odio.
        Senso di colpa paralizzante|Perdonarsi|Dall'espiazione continua al ritorno a una vita ordinaria.
        Vittimismo|Riconoscere la propria parte|Dalle accuse al tentativo di rimediare.
        Lealtà che diventa complicità|Denunciare chi si ama|Dalla copertura dei torti alla testimonianza.
        Curiosità senza freni|Rispettare ciò che non va aperto|Da una porta forzata a una porta lasciata chiusa.
        Bugie per abbellirsi|Accettarsi per quello che si è|Dalla leggenda inventata al racconto dei fatti.
        Indifferenza studiata|Prendere posizione|Dal non mi riguarda a un intervento non richiesto.
        Ira trattenuta che esplode|Dire il torto quando nasce|Dal silenzio rancoroso a una protesta detta in tempo.
        Senso di superiorità morale|Riconoscere una colpa propria|Dalla predica al pentimento.
        Attaccamento al denaro altrui|Restituire|Dal piccolo furto a un risarcimento volontario.
        Guarda altrove davanti alle ingiustizie|Pagare il prezzo di un intervento|Dalla prudenza complice a una difesa aperta.`),
       L(`Tutto comincia con un oggetto ritrovato per caso.
        L'innesco è un'accusa pubblica.
        Tutto comincia con un nome letto in un registro.
        L'innesco è una condanna che sa essere sbagliata.
        Tutto comincia con una voce che gira in paese.
        L'innesco è una firma estorta.
        Tutto comincia con una confessione ascoltata per errore.
        L'innesco è il ritorno di chi fu accusato.
        Tutto comincia con una lettera arrivata in ritardo.
        L'innesco è la morte di una figura di riferimento.
        Tutto comincia con un conto che non torna.
        L'innesco è la richiesta di testimoniare.
        Tutto comincia con una tomba profanata.
        L'innesco è un documento che riemerge durante dei lavori.
        Tutto comincia con un ordine che ripugna.`)]
    ];

    /* Note: [segreti, poste in gioco] */
    const HIDDEN = [
      // colpa
      [L(`Ha venduto un ricordo di famiglia e finge di averlo perso.
        Ha mancato un appuntamento da cui dipendeva la vita di qualcuno.
        Ha bruciato un testamento.
        Ha firmato al posto di un altro.
        Ha provocato l'incidente che tutti credono casuale.
        Ha sostituito un oggetto prezioso con una copia.
        Ha contraffatto una lettera per separare due persone.
        Ha cancellato un nome da un registro.
        Ha amato la persona che ha contribuito a rovinare.
        Ha lasciato che un altro pagasse per una sua mancanza.
        Ha intascato una somma destinata a una colletta.
        Ha taciuto durante un processo in cui poteva scagionare qualcuno.
        Ha abbandonato un compagno ferito.
        Ha appiccato da giovane un fuoco sfuggito di mano.
        Ha denunciato un vicino per prendersi la sua bottega.`),
       L(`Se emergesse, perderebbe ogni rispetto.
        Se emergesse, la famiglia si spaccherebbe.
        Se emergesse, finirebbe davanti a un giudice.
        Chi ne ha subìto il danno vive ancora a pochi passi.
        Esiste una persona che potrebbe provarlo.
        Ha già pagato per il silenzio altrui.
        Cerca di rimediare senza doverlo ammettere.
        Ha preparato una versione alternativa da raccontare.
        Il rimorso si ripresenta a ogni ricorrenza.
        Teme di parlarne nel sonno.
        Qualcuno ha cominciato a fare domande.
        Vorrebbe confessarlo, ma non trova a chi.
        Ha tentato di confessarlo una volta, senza riuscirci.
        Si racconta che chiunque avrebbe fatto lo stesso.
        Il tempo per rimediare sta per scadere.`)],
      // identità
      [L(`Ha usato per anni un altro nome.
        Non sa leggere bene e lo nasconde.
        Il suo titolo di studio o di mestiere è falso.
        Il merito che tutti gli riconoscono è di un'altra persona.
        Non ha mai visto i luoghi che racconta di aver visitato.
        La sua famiglia ha cambiato cognome una generazione fa.
        Ha un matrimonio mai sciolto altrove.
        Sa di non avere i genitori che il paese gli attribuisce.
        Ha smesso di credere a ciò che predica.
        Si fa passare per meno capace di quanto sia.
        Ha servito sotto le insegne di chi oggi tutti detestano.
        Ha rifiutato un titolo e non ha mai detto perché.
        Ha già tentato una volta di andarsene, ed è tornato di nascosto.
        Ha paura dell'acqua e inventa scuse per non ammetterlo.
        Ha inventato la persona di cui parla sempre.`),
       L(`Se emergesse, dovrebbe rifarsi una vita altrove.
        Se emergesse, perderebbe il lavoro.
        Se emergesse, diventerebbe lo zimbello di tutti.
        Una sola persona lo sospetta.
        Nessuno lo sa, finora.
        Qualcuno che viene dal suo passato potrebbe riconoscerlo.
        Evita con cura chiunque possa smascherarlo.
        Ha studiato ogni dettaglio per non contraddirsi.
        La finzione dura da così tanto che a volte ci crede.
        Vorrebbe dirlo alla persona che ama, ma rimanda.
        Un documento dimenticato in un archivio lo smentirebbe.
        Crede che ormai non importi più, e sbaglia.
        È convinto che tutti lo sappiano già.
        La stima di cui gode si regge su questo.
        Ogni domanda sull'infanzia lo mette in allarme.`)],
      // conoscenza
      [L(`Sa chi ha appiccato un incendio e non l'ha mai detto.
        Ha assistito a qualcosa che ufficialmente non è mai accaduto.
        Conosce un passaggio che non figura in nessuna mappa.
        Sa che una tomba del paese è vuota.
        Conosce a memoria un elenco di nomi da non pronunciare.
        Legge di nascosto la corrispondenza altrui.
        Conosce il vero autore di un'opera famosa.
        Ha visto il volto di chi manda le minacce.
        Sa dove si trova chi tutti stanno cercando.
        Ha origliato la conversazione che ha cambiato tutto.
        Conosce la data di un evento che gli altri non si aspettano.
        Sa che i conti della comunità sono falsificati.
        Ha riconosciuto in un notabile un antico malfattore.
        Sa che un eroe locale fuggì al momento del bisogno.
        Conosce il padre di un bambino che nessuno rivendica.`),
       L(`Chi è coinvolto farebbe di tutto per zittirlo.
        Parlare metterebbe in pericolo una persona cara.
        Tacere sta danneggiando un innocente.
        Aspetta il momento in cui potrà usarlo.
        Ha giurato di non rivelarlo.
        Senza prove, nessuno gli crederebbe.
        Possiede una sola prova, fragile.
        Qualcuno ha capito che sa.
        Ha ricevuto un avvertimento anonimo.
        Vorrebbe liberarsene, ma non sa di chi fidarsi.
        Ne ha accennato una volta da ubriaco.
        Più passa il tempo, più il silenzio diventa complicità.
        Dirlo cambierebbe gli equilibri di tutto il paese.
        Una sola altra persona lo sa e per ora tace.
        Ha scritto tutto e affidato il foglio a qualcuno.`)],
      // custodia
      [L(`Conserva lettere mai spedite.
        Possiede una seconda chiave di una casa altrui.
        Tiene nascosta una somma che non può spiegare.
        Ha nascosto in casa qualcuno ricercato.
        Possiede l'unica copia di una ricetta, di una formula o di una canzone.
        Tiene un registro dei torti subiti.
        Conserva un ritratto di una persona che dice di non conoscere.
        Tiene un diario in un alfabeto di sua invenzione.
        Ha sepolto qualcosa sotto un albero preciso.
        Ha ricevuto in custodia un oggetto e l'ha aperto.
        Riceve denaro da un mittente sconosciuto.
        Ha nel baule un'uniforme che non dovrebbe avere.
        Custodisce le ceneri di una persona creduta altrove.
        Possiede un atto che cambia la proprietà di un terreno.
        Alleva di nascosto un animale proibito.`),
       L(`Qualcuno sta cercando proprio questo.
        Una perquisizione rovinerebbe tutto.
        Non sa per quanto potrà ancora nasconderlo.
        Ha promesso di distruggere ogni traccia e non l'ha fatto.
        Cambia spesso nascondiglio.
        Se sparisse, non potrebbe nemmeno denunciarlo.
        Chi convive con lui comincia a sospettare.
        Qualcuno ha già frugato tra le sue cose.
        Vale più di tutto ciò che possiede.
        Non ha deciso a chi lasciarlo.
        Sa che dovrebbe consegnarlo a chi spetta.
        Basta un trasloco per farlo scoprire.
        Un debito potrebbe costringerlo a venderne il segreto.
        Si sveglia di notte per controllare.
        È l'unica cosa che porterebbe via in caso di fuga.`)]
    ];

    /* Relazioni: [legami, antefatti] */
    const BONDS = [
      // affetto e lealtà
      [L(`Si fida solo di
        Condivide un segreto con
        Protegge con discrezione
        Ha fatto una promessa a
        Prova un affetto non dichiarato per
        Ha salvato la vita a
        Deve la vita a
        Considera un modello
        Scrive regolarmente a
        Ha giurato fedeltà a
        Riceve consigli da
        Divide l'alloggio con
        Ha imparato il mestiere da
        Ha in comune un lutto con
        Gioca ogni sera a carte con`),
       L(`Il legame risale a un inverno difficile.
        Tutto è cominciato per caso, durante un viaggio.
        Nessuno dei due ama parlarne.
        La famiglia disapprova.
        Si è rinsaldato dopo un lutto.
        È nato da un favore non richiesto.
        Risale agli anni della formazione.
        Una partenza imminente rischia di spezzarlo.
        Dura da una notte passata a vegliare un malato.
        Si regge su poche parole e molte abitudini.
        In paese qualcuno ci ricama sopra.
        All'inizio non si sopportavano.
        Un malinteso recente lo sta incrinando.
        Nessuno dei due ricorda allo stesso modo il primo incontro.
        È l'unico legame che non ha mai messo in discussione.`)],
      // ostilità
      [L(`È in rivalità da anni con
        Ha rotto ogni rapporto con
        Invidia senza ammetterlo
        Ha testimoniato contro
        Teme più di ogni altra persona
        Non perdona un torto subìto da
        Si contende un'eredità con
        Ha giurato di rovinare
        Litiga a ogni incontro con
        Evita con cura
        Accusa di un furto
        Disprezza apertamente
        Ha sfidato davanti a tutti
        Sospetta di slealtà
        Ha cacciato di casa`),
       L(`Tutto nasce da una parola di troppo detta in pubblico.
        C'è di mezzo un pezzo di terra.
        C'è un equivoco mai chiarito.
        La faccenda risale a una notte di festa finita male.
        Le famiglie hanno preso posizione.
        In paese circolano due versioni.
        Un tempo erano inseparabili.
        Un terzo ha interesse a tenere accesa la lite.
        C'è di mezzo un amore conteso.
        Dura da troppo per ricordare chi abbia cominciato.
        Una tregua è saltata di recente.
        Tutto è partito da un affare andato male.
        Nessuno dei due è disposto a fare il primo passo.
        La posta si è alzata negli ultimi mesi.
        Un incarico comune li costringerà a incontrarsi.`)],
      // obblighi e affari
      [L(`Ha un debito di riconoscenza verso
        Deve del denaro a
        Fa da garante per
        Ha un accordo d'affari poco chiaro con
        Ha preso il posto di
        Custodisce un oggetto appartenuto a
        Lavora controvoglia per
        Aspetta un pagamento da
        Ha promesso un servizio a
        Divide una proprietà con
        Ha ceduto la propria quota a
        Gestisce i conti di
        Ha chiesto un favore che ancora pesa a
        Ha stretto un patto di reciproco silenzio con
        Ha in affitto casa o bottega da`),
       L(`Tutto nasce da un vecchio prestito.
        L'accordo fu preso con una stretta di mano.
        La scadenza si avvicina.
        Una delle due parti vorrebbe rivedere le condizioni.
        Esiste un foglio firmato che nessuno ha riletto.
        La famiglia non ne conosce l'entità.
        All'inizio sembrava conveniente per entrambi.
        Un cattivo raccolto ha cambiato i conti.
        Un terzo vorrebbe subentrare.
        C'è di mezzo una garanzia difficile da onorare.
        Il rapporto è cordiale solo in apparenza.
        L'intesa risale a tempi di bisogno.
        Scioglierla costerebbe troppo.
        Le cifre non tornano da qualche mese.
        Fu un parente a combinare tutto.`)],
      // clandestino
      [L(`Spia per conto di
        Ricatta, con molta cortesia,
        Subisce il ricatto di
        Ha mentito sul proprio conto a
        Si finge parente di
        Sorveglia a distanza
        Incontra di nascosto
        Passa informazioni a
        Nasconde la propria identità a
        Falsifica le lettere dirette a
        Segue ogni mossa di
        Riceve in segreto denaro da
        Ha sottratto un documento a
        Fornisce un alibi a
        Si serve senza dirlo del nome di`),
       L(`Nessun altro ne è al corrente.
        Una sola persona ha intuito qualcosa.
        Tutto è cominciato con una bugia a fin di bene.
        Ora non sa come uscirne.
        Un passo falso recente rischia di scoprire tutto.
        All'origine c'è una necessità di denaro.
        Si incontrano sempre in luoghi diversi.
        Il gioco dura da più di quanto avesse previsto.
        Ha cominciato per paura.
        Qualcuno dall'alto tira le fila.
        Con il tempo si è affezionato alla persona che inganna.
        Esiste un biglietto compromettente.
        La posta in gioco è il nome della famiglia.
        Vorrebbe smettere prima della prossima stagione.
        La verità verrebbe fuori al primo confronto.`)]
    ];
    // Controparti senza antefatti propri, compatibili con ogni tipo di legame.
    const OTHERS = L(`un parente lontano
      {un vecchio maestro|una vecchia maestra}
      {un vicino di casa|una vicina di casa}
      un'amicizia d'infanzia
      un fratello minore
      una sorella maggiore
      chi amministra la legge sul posto
      {un anziano del paese|un'anziana del paese}
      chi guida la comunità
      un socio in affari
      {un allievo promettente|un'allieva promettente}
      una persona appena arrivata
      {un medico stimato|una medica stimata}
      chi gestisce la locanda
      {un cugino|una cugina}
      {un mercante di passaggio|una mercante di passaggio}
      chi custodisce l'archivio locale
      {un artigiano rinomato|un'artigiana rinomata}
      {un superiore diretto|una superiora diretta}
      una persona con lo stesso cognome
      chi porta la posta
      {un coetaneo ambizioso|una coetanea ambiziosa}
      {un religioso del posto|una religiosa del posto}
      {uno zio benestante|una zia benestante}
      chi tiene la cassa comune
      {un forestiero riservato|una forestiera riservata}
      {un collega anziano|una collega anziana}
      chi possiede mezzo paese
      {un musicista girovago|una musicista girovaga}
      chi prepara i rimedi per tutti
      {un guardiano notturno|una guardiana notturna}
      una persona molto più giovane
      {un nipote|una nipote}
      chi organizza le feste
      {un ex compagno di studi|un'ex compagna di studi}
      {un cacciatore esperto|una cacciatrice esperta}
      chi ha l'ultima parola in famiglia
      {un notabile cortese|una notabile cortese}
      {un barcaiolo taciturno|una barcaiola taciturna}
      chi vende al mercato il banco accanto
      {un pittore squattrinato|una pittrice squattrinata}
      {un veterano|una veterana}
      chi ha studiato fuori ed è appena rientrato
      {un fornaio mattiniero|una fornaia mattiniera}
      {un ufficiale in congedo|un'ufficiale in congedo}
      una persona che vive ai margini
      {un apprendista distratto|un'apprendista distratta}
      chi ha la memoria più lunga del paese
      {un benestante caduto in disgrazia|una benestante caduta in disgrazia}
      {un figlio adottivo|una figlia adottiva}
      chi presta denaro
      {un viaggiatore abituale|una viaggiatrice abituale}
      {un insegnante severo|un'insegnante severa}
      chi cura gli animali
      {un sarto pettegolo|una sarta pettegola}
      {un padrino|una madrina}
      chi comanda la guardia
      {un suocero|una suocera}
      chi tutti chiamano per le riparazioni
      {un cantastorie|una cantastorie}`);

    const FUNCTIONS = [
      { s: "Eroe", a: ["Eroe"] }, { s: "Aiutante", a: ["Alleato", "Briccone", "Mutaforma"] },
      { s: "Antagonista", a: ["Ombra", "Guardiano della soglia"] }, { s: "Donatore", a: ["Mentore", "Guardiano della soglia"] },
      { s: "Mandante", a: ["Messaggero", "Mentore"] }, { s: "Falso eroe", a: ["Mutaforma", "Briccone"] },
      { s: "Principessa e padre", a: ["Alleato", "Messaggero"] }
    ];

    // Mazzo senza reimmissione: una voce torna disponibile solo a elenco esaurito.
    const DECK_KEY = "arcana-nomi-mazzi";
    let decks = {};
    try { decks = JSON.parse(localStorage.getItem(DECK_KEY)) || {}; } catch (e) {}
    function draw(values) {
      const id = `${values.length}:${values[0]}`;
      let used = new Set(decks[id]);
      let free = values.filter(v => !used.has(v));
      if (!free.length) { used = new Set(); free = values; }
      const value = pick(free);
      decks[id] = [...used.add(value)];
      try { localStorage.setItem(DECK_KEY, JSON.stringify(decks)); } catch (e) {}
      return value;
    }

    const inflect = (s, g) => s.replace(/\{([^|{}]*)\|([^{}]*)\}/g, (_, m, f) => g === "femminile" ? f : m);
    // Voce intera dall'elenco, oppure azione, oggetto e vincolo della stessa famiglia.
    function makeDesire() {
      if (Math.random() < 0.5) return draw(DESIRES);
      const [actions, objects, limits] = pick(WANTS);
      return `${draw(actions)} ${draw(objects)}, ${draw(limits)}`;
    }
    function settingOf() {
      if (state.setting !== "auto") return state.setting;
      return state.category === "fantasy" ? "fantasy" : state.category === "scifi" ? "fantascienza" : "contemporanea";
    }
    function makeDescription(setting) {
      const raceFits = (state.category === "fantasy" && setting === "fantasy") || (state.category === "scifi" && setting === "fantascienza" && state.race !== "umani_scifi");
      const synthetic = raceFits && state.race === "sintetici";
      const age = synthetic ? `In servizio da ${1 + Math.floor(Math.random() * 40)} anni` : `Età: ${16 + Math.floor(Math.random() * 56)} anni`;
      const places = setting === "fantascienza" && state.category === "scifi" ? ["pianeta", "colonia", "stazione"] : ["citta", "cittadina", "villaggio"];
      const origin = generateWith("localita", pick(places));
      const look = draw((raceFits && RACE_LOOKS[state.race]) || HUMAN_LOOKS);
      return `${age}.${origin ? ` Provenienza: ${origin}.` : ""} ${capitalize(look)}; ${draw(DETAILS)}.`;
    }
    // Restituisce solo i campi richiesti da "keys".
    function proceduralFields(keys, gender, ctx = {}) {
      const setting = settingOf();
      // Se la scheda ha già un difetto noto, bisogno e arco restano coerenti con quello.
      const known = !keys.includes("difetto") ? (ctx.difetto || "") : "";
      let theme, core;
      const trio = () => {
        if (core) return core;
        theme = THEMES.find(([list]) => list.some(c => c.split("|")[0] === known));
        core = theme ? theme[0].find(c => c.split("|")[0] === known) : draw((theme = pick(THEMES))[0]);
        return core = core.split("|");
      };
      const fn = pick(FUNCTIONS);
      const others = (ctx.altri || []).filter(n => String(n).trim());
      const make = {
        nome: () => generateWith(gender, "all") || "",
        descrizione: () => makeDescription(setting),
        ruolo: () => capitalize(inflect(draw(ROLES[setting]), gender)),
        desiderio: makeDesire,
        difetto: () => trio()[0],
        bisogno: () => trio()[1],
        arco: () => `${trio()[2]} ${draw(theme[1])}`,
        voce: () => {
          const [rhythm, words, pressure] = pick(VOICE);
          return `${draw(rhythm)}; ${draw(words)}. ${draw(pressure)}`;
        },
        relazioni: () => {
          const [bonds, origins] = pick(BONDS);
          return `${draw(bonds)} ${others.length ? pick(others) : inflect(draw(OTHERS), gender)}. ${draw(origins)}`;
        },
        note: () => {
          const [secrets, stakes] = pick(HIDDEN);
          return `${draw(secrets)} ${draw(stakes)}`;
        },
        sfere: () => [fn.s],
        archetipi: () => [pick(fn.a)]
      };
      return Object.fromEntries(keys.map(k => [k, make[k]()]));
    }
    const ALL_KEYS = ["nome", "descrizione", "ruolo", "desiderio", "difetto", "bisogno", "arco", "voce", "relazioni", "note", "sfere", "archetipi"];
    const LINKED = ["difetto", "bisogno", "arco"];

    const SUBTYPE_OF_TYPE = {
      "Continente": ["continente"], "Paese": ["paese"], "Regione": ["regione"],
      "Città": ["citta", "cittadina", "villaggio"],
      "Ambiente naturale": ["fiume", "lago", "montagna", "foresta", "isola"],
      "Quartiere": ["quartiere"], "Via": ["via"], "Piazza": ["piazza"], "Viale": ["viale"], "Strada": ["strada"], "Edificio": ["edificio"], "Piano": ["piano"], "Stanza": ["stanza"],
      "Mobile": ["mobile"], "Contenitore": ["contenitore"], "Scomparto": ["scomparto"], "Veicolo": ["veicolo"]
    };
    function generateWith(type, subtype) {
      const saved = [state.type, state.geoSubtype];
      state.type = type;
      state.geoSubtype = subtype;
      try { return generateOne(); }
      finally { [state.type, state.geoSubtype] = saved; }
    }
    function getContextTag(type = state.type) {
      const cat = { reali: "Reale", sounding: "Verosimile", fantasy: "Fantasy", scifi: "Sci-Fi" }[state.category];
      const ctx = state.category === "reali" || state.category === "sounding" ? REAL_DB[state.language].label
        : (state.category === "fantasy" ? FANTASY_RACES[state.race] : SCIFI_RACES[state.race]).label;
      return `${cat} · ${ctx} · ${type === "localita" ? "Località" : capitalize(type)}`;
    }
    /* ---------- API pubblica ---------- */
    const OPZIONI = ["category", "language", "race", "includeSurname", "includeEpithet", "complexity", "markovOrder", "fantasyIdentity", "setting"];
    return {
      // imposta i parametri di generazione (solo quelli noti)
      config(o = {}) { for (const k of OPZIONI) if (o[k] !== undefined) state[k] = o[k]; },
      opzioni() { return Object.fromEntries(OPZIONI.map(k => [k, state[k]])); },
      // nome (tipo: "maschile" | "femminile" | "localita") con sottotipo opzionale ("all" o chiave di SOTTOTIPI)
      genera(tipo, sottotipo = "all") { lastGeo = ""; return generateWith(tipo, sottotipo); },
      ultimoGeo() { return lastGeo; },
      etichetta(tipo) { return getContextTag(tipo); },
      sottotipiDiTipo: SUBTYPE_OF_TYPE,
      // campi del personaggio: ctx = { difetto, altri: [nomi dei personaggi già presenti] }
      personaggio(chiavi, genere, ctx) { return proceduralFields(chiavi, genere, ctx); },
      chiaviPersonaggio: ALL_KEYS,
      chiaviCollegate: LINKED,
      lingue: Object.fromEntries(Object.entries(REAL_DB).map(([k, v]) => [k, v.label])),
      razzeFantasy: Object.fromEntries(Object.entries(FANTASY_RACES).map(([k, v]) => [k, v.label])),
      razzeScifi: Object.fromEntries(Object.entries(SCIFI_RACES).map(([k, v]) => [k, v.label])),
      etichetteStrutture: STRUCT_LABELS,
      etichetteGrandi: LARGE_LABELS,
      sottotipiStandard: GEO_SUBTYPES_STANDARD,
      sottotipiScifi: GEO_SUBTYPES_SCIFI
    };
})();
