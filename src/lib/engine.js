/* Logic Arcade puzzle engine: name pools, scenarios, generator, solver and question builder. */
/* Logic Arcade content: name pools and scenarios. Loaded before engine.js. */
const W_=s=>s.trim().split(/\s*,\s*/);
const RAW={
surname:W_(`Abbott,Abe,Abara,Acosta,Adair,Adams,Adeyemi,Agarwal,Aguilar,Ahmed,Akers,Akhtar,Alder,Alvarez,Amato,Anand,Andersen,Ansari,Archer,Arias,Arnaud,Asante,Ash,Atwood,Avila,Ayala,
Baker,Banerjee,Barros,Barton,Bauer,Becker,Bell,Benitez,Berg,Bianchi,Bishop,Blake,Boateng,Bose,Boyd,Brandt,Brennan,Brooks,Bui,Burke,Byrne,
Cabrera,Cain,Calder,Campos,Cardenas,Carver,Castillo,Chan,Chaudhry,Chen,Cho,Choi,Clarke,Cohen,Cole,Conti,Cortez,Costa,Crane,Cruz,Cullen,
Dahl,Dalton,Das,Davies,Delgado,Dempsey,Desai,Diallo,Diaz,Dixon,Dorsey,Doyle,Drake,Duarte,Dubois,Duffy,Dunn,Duval,
Eaton,Ebert,Edwards,Egan,Ellis,Emery,Engel,Ennis,Erikson,Espinoza,Estrada,Evans,Eze,
Fabian,Fallon,Farah,Farrell,Faulk,Feng,Ferrara,Fields,Finch,Fischer,Flores,Flynn,Fong,Ford,Foster,Fox,Frey,Fujita,Fuller,
Gaines,Galvez,Gandhi,Garcia,Garza,Geller,Ghosh,Gibbs,Giles,Glass,Gomez,Gordon,Grant,Gray,Greer,Grimes,Gupta,Guzman,
Haas,Haddad,Hale,Hall,Hamid,Hansen,Hardy,Harper,Hayes,Healy,Hess,Hill,Hirsch,Ho,Holt,Hong,Horne,Howell,Huang,Hughes,Hunt,Hussain,
Ibarra,Ibsen,Ide,Iglesias,Ikeda,Imai,Ingram,Iqbal,Irwin,Ishii,Iverson,Ivey,Iyer,
Jacobs,Jaffe,Jain,James,Jansen,Jarvis,Jensen,Jiang,Jimenez,Johns,Joshi,Joyce,Juarez,Jung,
Kahn,Kamara,Kane,Kapoor,Kato,Kaur,Keane,Keller,Kemp,Khan,Kim,Kirby,Klein,Knox,Koch,Kowalski,Kramer,Kumar,Kwon,
Lacey,Lam,Lambert,Lane,Larsen,Lau,Leblanc,Lee,Leon,Levy,Lim,Lindqvist,Lin,Lloyd,Lopez,Lowe,Lucero,Lund,Lynch,
Mack,Madsen,Mahmoud,Malik,Mann,Marin,Marsh,Mason,Mathis,Medina,Mehta,Mendez,Meyer,Mills,Mishra,Molina,Moreau,Morales,Moss,Murphy,Murray,
Nadeem,Nagy,Nair,Nakamura,Nash,Navarro,Neal,Nelson,Newman,Ng,Nguyen,Nichols,Nieves,Noble,Nolan,Norris,Novak,Nunez,
Oakes,Obi,Ochoa,Odom,Ogden,Oh,Okafor,Okoro,Oliver,Olsen,Ong,Ortega,Ortiz,Osborne,Osei,Ota,Owens,
Pace,Padilla,Palmer,Pan,Park,Parks,Patel,Paz,Pearce,Pena,Perez,Perry,Petrov,Pham,Pierce,Pike,Poole,Porter,Price,Pugh,
Qadir,Qian,Quade,Quan,Quigley,Quinn,Quintero,Quiroga,
Rahman,Ramirez,Ramos,Rao,Ray,Reed,Reese,Reid,Reyes,Rhodes,Rice,Rios,Rivera,Roach,Rojas,Rossi,Roth,Roy,Ruiz,Russo,Ryan,
Saeed,Saito,Salas,Sanchez,Santos,Sato,Sawyer,Schmidt,Sen,Shah,Sharma,Shaw,Silva,Singh,Sloan,Soto,Stone,Suarez,Sutton,Swann,
Tahir,Takeda,Tan,Tanaka,Tate,Teague,Thorne,Tian,Toledo,Torres,Tran,Travis,Trent,Tucker,Turner,Tyler,
Udall,Ueda,Underwood,Unger,Upton,Urban,Uribe,Usman,
Vaca,Vale,Valdez,Vance,Varga,Vargas,Vasquez,Vaughn,Vega,Verma,Vidal,Vogel,Volkov,Vu,
Wade,Walsh,Walton,Wang,Ward,Watts,Weber,Wells,West,Wheeler,Whyte,Wilde,Wolfe,Wong,Wood,Wright,Wu,Wyatt,
Xavier,Xia,Xiong,Xu,Xue,
Yamada,Yan,Yates,Yeo,Yildiz,Yoon,Young,Yu,Yusuf,
Zaman,Zamora,Zapata,Zeller,Zhang,Zhao,Zhou,Ziegler,Zimmer,Zubair`),
first:W_(`Aaliyah,Abel,Ada,Adele,Aiden,Aiko,Alma,Amara,Amir,Anika,Anya,Arlo,Asha,Astrid,Ava,Axel,Aziz,
Bea,Bella,Ben,Bianca,Bo,Boris,Bree,Brody,Bruno,
Cai,Cal,Camila,Carmen,Cass,Celia,Chloe,Cleo,Cole,Cora,Cyrus,
Dahlia,Dana,Dante,Dara,Dev,Diego,Dina,Dmitri,Dora,Duke,
Eden,Edgar,Eli,Ella,Emil,Emma,Enzo,Esme,Ezra,
Fatima,Felix,Fern,Finn,Fiona,Flora,Florian,Frank,Freya,
Gabe,Gemma,Gia,Gideon,Gina,Grace,Gus,Gwen,
Hana,Harper,Hassan,Hazel,Hector,Heidi,Hiro,Holly,Hugo,
Ian,Ida,Igor,Ilse,Imani,Ines,Ingrid,Iris,Isaac,Ivan,Ivy,
Jada,Jade,Jai,Jasper,Javier,Jin,Joel,Jonah,Jude,June,
Kai,Kara,Keanu,Kenji,Kian,Kira,Knox,Kofi,
Lana,Lars,Layla,Leah,Lena,Leo,Liam,Lila,Luca,Luna,
Mae,Malik,Mara,Marco,Maya,Mei,Milo,Mira,Moses,
Nadia,Nash,Nell,Nia,Nico,Nina,Noah,Noor,Nora,
Oakley,Olga,Olive,Omar,Ona,Ora,Oren,Oscar,Otis,
Pablo,Paige,Paz,Penny,Petra,Pia,Pierre,Priya,
Quin,Quincy,Quinta,
Rafael,Rhea,Rio,Rohan,Rosa,Rose,Rory,Ruby,Rumi,
Sage,Sami,Sana,Sasha,Selma,Sven,Sofia,Stella,
Tara,Tariq,Tess,Theo,Thea,Tobias,Toby,Tomas,
Uma,Umar,Una,Uri,Ursula,
Val,Vera,Vic,Vik,Viola,Vivian,
Wade,Wanda,Wes,Willa,Wren,
Xander,Xavi,Xena,
Yara,Yosef,Yuki,Yusuf,Yves,
Zain,Zara,Zeke,Zelda,Zoe,Zora`),
city:W_(`Aberdeen,Accra,Adelaide,Algiers,Amman,Amsterdam,Ankara,Antwerp,Athens,Atlanta,Austin,
Baku,Bangkok,Barcelona,Beirut,Belfast,Berlin,Bern,Bilbao,Bogotá,Bologna,Boston,Brisbane,Bruges,Budapest,
Cairo,Calgary,Cancún,Cardiff,Chennai,Chicago,Cologne,Copenhagen,Cork,Cusco,
Dakar,Dallas,Delhi,Denver,Detroit,Doha,Dresden,Dubai,Dublin,Durban,
Edinburgh,Eindhoven,
Fez,Florence,Fukuoka,
Galway,Gdańsk,Geneva,Genoa,Glasgow,Granada,Graz,
Hamburg,Hanoi,Havana,Helsinki,Hobart,Houston,
Ibiza,Innsbruck,Istanbul,Izmir,
Jaipur,Jakarta,Juneau,
Kampala,Kigali,Kingston,Kraków,Kyoto,
Lagos,Leeds,Lima,Lisbon,Ljubljana,London,Lyon,
Madrid,Malmö,Manila,Marseille,Melbourne,Memphis,Miami,Milan,Montreal,Mumbai,Munich,
Nairobi,Nantes,Naples,Nashville,Nice,
Oaxaca,Odessa,Omaha,Oporto,Osaka,Oslo,Ottawa,Oxford,
Palermo,Paris,Perth,Phoenix,Porto,Prague,
Quebec,Quito,
Reno,Reykjavik,Riga,Rome,Rotterdam,
Salzburg,Santiago,Seattle,Seoul,Seville,Sofia,Sydney,
Taipei,Tallinn,Tampa,Tbilisi,Tokyo,Toronto,Tunis,Turin,
Udaipur,Ulm,Utrecht,
Valencia,Valletta,Vancouver,Venice,Verona,Vienna,Vilnius,
Warsaw,Wellington,Winnipeg,
Yerevan,Yokohama,York,
Zagreb,Zanzibar,Zurich`),
food:W_(`Arepas,Arancini,Baklava,Bao,Bibimbap,Biryani,Borscht,Brioche,Burritos,Cannoli,Ceviche,Chili,Churros,Couscous,Crepes,Curry,Dal,Dumplings,Éclairs,Empanadas,Enchiladas,
Falafel,Focaccia,Fondue,Gazpacho,Gelato,Gnocchi,Goulash,Gumbo,Gyoza,Halloumi,Hummus,Injera,Jambalaya,Jollof,Kebabs,Kimchi,Kofta,Laksa,Lasagna,Latkes,
Mochi,Moussaka,Naan,Nachos,Nougat,Okonomiyaki,Omelets,Paella,Pakoras,Pho,Pierogi,Poutine,Quesadillas,Quiche,Ramen,Ratatouille,Risotto,Rotis,
Samosas,Satay,Shawarma,Soba,Souvlaki,Sushi,Tacos,Tagine,Tamales,Tempura,Tiramisu,Udon,Vindaloo,Waffles,Wontons,Yakitori,Ziti`),
music:W_(`Afrobeat,Ambient,Bachata,Bebop,Bhangra,Bluegrass,Blues,Bossa nova,Calypso,Cumbia,Disco,Dubstep,Electro,Emo,Flamenco,Folk,Funk,Fado,Gospel,Grime,Grunge,
Highlife,House,Indie,Jazz,Jungle,K-pop,Klezmer,Kwaito,Lo-fi,Mambo,Merengue,Motown,Neo-soul,New wave,Opera,Polka,Punk,Qawwali,Ragtime,Reggae,Reggaeton,Rumba,
Salsa,Samba,Ska,Soca,Soul,Swing,Tango,Techno,Trance,Trap,Urban folk,Vaporwave,Waltz,Western swing,Yodel,Zouk,Zydeco`),
animal:W_(`Aardvark,Albatross,Alpaca,Armadillo,Badger,Beaver,Bison,Bobcat,Camel,Capybara,Caribou,Cheetah,Cobra,Condor,Crane,Dingo,Dolphin,Donkey,Duck,Eagle,Egret,Eland,Elk,Emu,
Falcon,Ferret,Flamingo,Fox,Gazelle,Gecko,Gibbon,Giraffe,Gorilla,Hare,Hedgehog,Heron,Hippo,Hyena,Ibex,Ibis,Iguana,Impala,Jackal,Jaguar,Jellyfish,Kangaroo,Kestrel,Kiwi,Koala,
Lemur,Leopard,Llama,Lynx,Macaw,Manatee,Marmot,Meerkat,Moose,Narwhal,Newt,Nightingale,Ocelot,Okapi,Orca,Osprey,Otter,Owl,Panda,Pelican,Penguin,Puffin,Python,
Quail,Quokka,Rabbit,Raccoon,Raven,Reindeer,Rhino,Salamander,Seal,Sloth,Stork,Swan,Tapir,Tiger,Toucan,Turtle,Urchin,Vicuña,Viper,Vole,Vulture,Wallaby,Walrus,Wolf,Wombat,Yak,Zebra`),
plant:W_(`Acacia,Agave,Aloe,Amaryllis,Aster,Azalea,Basil,Begonia,Bluebell,Cactus,Camellia,Clover,Cosmos,Crocus,Daffodil,Dahlia,Daisy,Elder,Edelweiss,Fern,Foxglove,Freesia,
Gardenia,Geranium,Heather,Hibiscus,Holly,Hosta,Hyacinth,Iris,Ivy,Jasmine,Juniper,Kale,Lavender,Lilac,Lily,Lotus,Lupine,Magnolia,Marigold,Mint,Myrtle,Nasturtium,
Oleander,Orchid,Pansy,Peony,Petunia,Poppy,Primrose,Quince,Rose,Rosemary,Sage,Snapdragon,Sunflower,Thistle,Thyme,Tulip,Verbena,Violet,Wisteria,Yarrow,Yucca,Zinnia`),
gem:W_(`Agate,Amber,Amethyst,Beryl,Bloodstone,Citrine,Coral,Diamond,Emerald,Feldspar,Garnet,Granite,Hematite,Iolite,Jade,Jasper,Kyanite,Lapis,Malachite,Marble,Moonstone,
Nephrite,Obsidian,Onyx,Opal,Pearl,Peridot,Quartz,Ruby,Sapphire,Slate,Topaz,Tourmaline,Turquoise,Unakite,Variscite,Wulfenite,Zircon`),
star:W_(`Altair,Antares,Arcturus,Bellatrix,Betelgeuse,Canopus,Capella,Castor,Deneb,Diphda,Electra,Elnath,Fomalhaut,Gemma,Hadar,Hamal,Izar,Jabbah,Kochab,Lyra,Maia,Merak,Mira,
Nunki,Nashira,Orion,Pollux,Polaris,Procyon,Rigel,Regulus,Sirius,Spica,Thuban,Tarazed,Unuk,Vega,Wezen,Yildun,Zosma`)
};

/* generated pools: combine parts for thousands of fresh names */
const ADJ=W_(`Amber,Ashen,Autumn,Azure,Bright,Brisk,Broken,Burning,Calm,Cedar,Cobalt,Copper,Crimson,Crystal,Dawn,Distant,Drifting,Dusky,Early,Echoing,Electric,Emerald,Endless,Faded,Falling,Frozen,
Gentle,Gilded,Golden,Hidden,Hollow,Honey,Idle,Indigo,Iron,Ivory,Jade,Jagged,Jolly,Keen,Kind,Last,Lazy,Lemon,Lost,Lucky,Lunar,Marble,Midnight,Misty,Molten,Neon,Noble,Northern,
Oaken,Ocean,Open,Paper,Pale,Patient,Quiet,Quick,Radiant,Restless,Rusty,Scarlet,Secret,Silver,Silent,Solar,Stone,Summer,Swift,Tidal,Velvet,Violet,Wandering,Wild,Winter,Woven,Young,Zesty`);
const NOUN=W_(`Anchor,Arrow,Atlas,Bay,Beacon,Bell,Bridge,Brook,Canyon,Castle,Comet,Compass,Coast,Crown,Current,Delta,Desert,Dream,Ember,Echo,Falcon,Feather,Field,Forest,Garden,Glacier,Grove,Harbor,
Harvest,Hill,Horizon,Island,Ivy,Journey,Jungle,Kingdom,Kite,Lagoon,Lantern,Lighthouse,Meadow,Mirror,Mountain,Night,Oasis,Orchard,Palace,Path,Prairie,Quarry,Quill,Rain,
Ridge,River,Road,Sail,Shadow,Shore,Sky,Spark,Spring,Star,Storm,Summit,Thunder,Tide,Tower,Trail,Valley,Voyage,Willow,Wind,Window,Wolf,Yard,Zephyr`);
const PRE=W_(`Arc,Bright,Blue,Clear,Cloud,Core,Crest,Data,Deep,Echo,Ever,Field,First,Flex,Flow,Fresh,Gold,Green,Grid,High,Hyper,Insight,Iron,Jet,Key,Kind,Leaf,Light,Link,Loop,
Main,Mind,Next,Nova,North,Open,Orbit,Peak,Pixel,Prime,Quant,Quick,Red,River,Rock,Sage,Signal,Silver,Sky,Smart,Solar,Spark,Star,Stone,Sun,Swift,True,Union,Vast,Vector,Vine,Wave,West,Wise,Yield,Zen,Zinc`);
const SUF=W_(`base,beam,bird,bit,bloom,bolt,bridge,cast,craft,dock,dot,field,flow,forge,gate,grid,grove,hub,lab,lane,leaf,line,link,loop,mark,mint,nest,path,peak,point,port,quest,ridge,root,scape,shift,side,spark,spring,stack,stream,tide,tree,vault,verse,ware,wave,way,well,works,yard`);
const gen2=(a,b,join='')=>{const o=[];for(const x of a)for(const y of b)if(x.toLowerCase()!==y.toLowerCase())o.push(x+join+y);return o};
RAW.first.push(...W_(`Abby,Adrian,Agnes,Ahmed,Aisha,Alba,Alec,Alice,Alina,Ally,Amos,Ana,Andre,Angus,Anton,Ari,Arjun,Ash,Aubrey,August,Ayla,Bailey,Basil,Beau,Benji,Bettina,Blair,Blythe,Bodhi,Brynn,Callum,Camille,Carlos,Casey,Cedric,Chiara,Clara,Colm,Conrad,Cosmo,Dai,Dalia,Daphne,Darius,Delia,Desmond,Dilan,Dominic,Dov,Duncan,Ebony,Edith,Effie,Elan,Elif,Eloise,Elsa,Emeka,Enid,Erin,Esteban,Etta,Evan,Fabio,Faye,Femi,Fergus,Fidel,Fleur,Ford,Gael,Gareth,Georgia,Gil,Ginny,Goran,Greta,Gwyn,Hadley,Hal,Hamza,Harlow,Helga,Henri,Hollis,Honor,Hunter,Ilan,Ilya,Indira,Inez,Isla,Ismael,Iva,Jamal,Janelle,Jaya,Jem,Jett,Joaquin,Jolene,Josie,Julian,Juno,Kaito,Kamal,Karim,Kasia,Kat,Keiko,Kemal,Kit,Kiran,Laila,Lark,Laszlo,Leif,Lennox,Lior,Lola,Lorne,Lucia,Lyle,Mabel,Magnus,Maren,Mateo,Matilda,Max,Meera,Mika,Miles,Minh,Monty,Nadine,Naomi,Nate,Ned,Neve,Nikhil,Niles,Nova,Odette,Ollie,Omari,Opal,Orla,Orson,Ottilie,Pascal,Pearl,Percy,Phoebe,Piers,Pilar,Poppy,Quentin,Quill,Rafe,Rami,Reggie,Remy,Rex,Rhys,Rita,Roman,Ronan,Roxy,Rufus,Saoirse,Sal,Santiago,Saul,Seren,Shiloh,Silas,Simone,Soren,Suki,Tamsin,Taj,Teo,Tilly,Tomas,Trina,Tristan,Uli,Ulla,Umber,Uriel,Vada,Vance,Vaughn,Veda,Viggo,Vinnie,Walt,Wendell,Westley,Wilbur,Winnie,Wyatt,Ximena,Xiomara,Yael,Yasmin,Yoshi,Yuri,Zadie,Zahra,Zander,Ziggy`));RAW.surname.push(...W_(`Abara,Abebe,Achebe,Ainsworth,Alonso,Amari,Apara,Arndt,Ashby,Baird,Baptiste,Barnes,Batra,Baxter,Bennet,Bergman,Bhatt,Blackwood,Bolton,Bonnet,Brandon,Brock,Buckley,Cahill,Calloway,Carrasco,Castro,Chopra,Coates,Collier,Cooke,Cordero,Crowley,Dao,Darby,Dasgupta,Deacon,Dekker,Devlin,Donoghue,Dorian,Dykstra,Eastman,Ekwueme,Elmore,Esposito,Everett,Fairbanks,Falk,Farouk,Fenwick,Figueroa,Fitch,Fraser,Fuentes,Gale,Gallo,Gentry,Gill,Godfrey,Goh,Graves,Guerrero,Hadley,Hahn,Hartley,Hawkins,Hendrix,Hidalgo,Holloway,Hoyt,Ingersoll,Inoue,Islam,Ito,Jaramillo,Jennings,Jeon,Juneau,Kagame,Kaplan,Keating,Kendall,Kerr,Kinsella,Kirk,Kobayashi,Koenig,Lachance,Laird,Langley,Larkin,Lattimore,Leung,Linden,Lorenz,Lozano,Macias,Maddox,Mbeki,Mercer,Merritt,Monroe,Montoya,Morrow,Munoz,Nakashima,Neville,Nkemelu,Norwood,Nwosu,Oduya,Oyelaran,Ozturk,Paget,Parrish,Pascal,Pereira,Pfeiffer,Prescott,Quarles,Quaye,Quesada,Radcliffe,Rafferty,Ramsey,Rasmussen,Redford,Rinaldi,Rowe,Sabo,Salinas,Sanders,Sauer,Serrano,Sherwood,Sinclair,Solberg,Stanton,Strand,Takahashi,Tamura,Tennant,Thibault,Thorson,Toussaint,Trujillo,Ulloa,Umeh,Upshaw,Urquhart,Valentin,Vanterpool,Varela,Villa,Voss,Wakefield,Waller,Waverly,Whitfield,Winslow,Woodward,Yamamoto,Yardley,Yearwood,Yoshida,Zelaya,Zeng,Zuniga`));
const POOLS={...RAW,
  title:gen2(ADJ,NOUN,' '),
  company:gen2(PRE,SUF).map(s=>s.charAt(0).toUpperCase()+s.slice(1)),
  boat:gen2(ADJ,NOUN,' '),
  robot:(()=>{const o=[];for(const c of 'ABCDEFGHJKLMNPRSTVWXYZ')for(let i=1;i<100;i++)o.push(`${c}-${i}`);return o})()
};

/* ---------- scenarios ---------- */
/* ordering: [frame, pool, unit, units, text, categories?]  {n} {l} {days} are filled in */
const ORD_SC=`
time|music|song|songs|A radio host will play exactly {n} songs, one from each of these genres: {l}. The songs are played one at a time.|fast|slow
time|surname|lecture|historians|Exactly {n} historians, {l}, will each give one lecture, one per day on {n} consecutive days.|senior|junior
time|food|dish|dishes|A chef will serve a tasting menu of exactly {n} dishes, {l}, one after another.|hot|cold
time|first|audition|actors|A theater will audition exactly {n} actors, {l}, one at a time.|veteran|newcomer
time|title|novel|novels|A book club will read exactly {n} novels, {l}, one per month for {n} consecutive months.|long|short
time|company|pitch|startups|Exactly {n} startups, {l}, will each pitch once to a panel of investors, one at a time.|funded|unfunded
time|city|flight|flights|Exactly {n} flights depart one at a time from a single gate, each to a different city: {l}.|domestic|international
time|surname|interview|candidates|A firm will interview exactly {n} candidates, {l}, one after another.|internal|external
time|animal|exhibit|exhibits|A zoo tour visits exactly {n} exhibits, {l}, one after another.|indoor|outdoor
time|first|speech|speakers|At a graduation, exactly {n} student speakers, {l}, will each speak once, one at a time.|graduate|undergraduate
time|surname|witness|witnesses|In a trial, exactly {n} witnesses, {l}, will each testify once, one at a time.|expert|lay
time|title|film|films|A film festival screens exactly {n} films, {l}, one after another on a single screen.|foreign|domestic
time|gem|lot|lots|An auction house will sell exactly {n} gemstone lots, {l}, one at a time.|rare|common
time|first|chef|chefs|Exactly {n} chefs, {l}, will each lead one cooking class, one per week for {n} consecutive weeks.|pastry|savory
time|star|launch|satellites|A space agency will launch exactly {n} satellites, {l}, one at a time.|weather|research
time|robot|test|robots|A lab will test exactly {n} robots, {l}, one at a time.|wheeled|legged
time|music|set|bands|Exactly {n} bands, each playing one genre, {l}, perform one after another at a festival.|loud|acoustic
time|surname|case|attorneys|Exactly {n} attorneys, {l}, will each argue one case before a judge, one case at a time.|civil|criminal
time|plant|bloom|flowers|In a greenhouse, exactly {n} flowers, {l}, bloom one after another, with no two blooming at the same time.|annual|perennial
time|first|turn|players|Exactly {n} players, {l}, each take exactly one turn in a board game, one at a time.|new|returning
time|boat|departure|boats|Exactly {n} boats, {l}, leave a harbor one at a time.|sail|motor
time|company|meeting|clients|A consultant meets with exactly {n} clients, {l}, one after another.|local|remote
time|food|course|courses|A cooking show prepares exactly {n} recipes, {l}, one per episode across {n} episodes.|vegetarian|meat
time|city|stop|cities|A touring band plays exactly {n} cities, {l}, one concert per city in sequence.|coastal|inland
day|surname|meeting|managers|Exactly {n} managers, {l}, will each hold one team meeting, one per day from {days}.|remote|onsite
day|first|shift|tutors|Exactly {n} tutors, {l}, each lead one study session, one per day from {days}.|math|writing
day|food|special|specials|A cafe offers exactly {n} daily specials, {l}, one each day from {days}.|sweet|savory
day|music|show|genres|A radio station features exactly {n} genres, {l}, one each day from {days}.|old|new
day|surname|deposition|witnesses|A law firm schedules exactly {n} depositions, of {l}, one per day from {days}.|friendly|hostile
day|animal|visit|animals|A vet visits exactly {n} farm animals, {l}, one per day from {days}.|large|small
day|company|demo|vendors|An office hosts exactly {n} vendor demos, from {l}, one each day from {days}.|software|hardware
day|first|walk|dog walkers|Exactly {n} dog walkers, {l}, each cover one day from {days}.|morning|evening
day|title|reading|poets|A bookstore hosts exactly {n} poetry readings, titled {l}, one per day from {days}.|new|classic
lr|title|book|books|Exactly {n} books, {l}, are arranged on a shelf in positions 1 through {nd}, numbered from left to right.|hardcover|paperback
lr|plant|flower|flowers|A gardener plants exactly {n} flowers, {l}, in a single row of plots numbered 1 through {nd} from left to right.|tall|short
lr|first|coworker|coworkers|Exactly {n} coworkers, {l}, park in a row of spaces numbered 1 through {nd} from left to right, one car per space.|electric|gas
lr|animal|animal|animals|A shelter houses exactly {n} animals, {l}, in a row of kennels numbered 1 through {nd} from left to right, one per kennel.|young|old
lr|gem|stone|stones|A jeweler sets exactly {n} stones, {l}, in a row on a bracelet, in positions 1 through {nd} from left to right.|clear|opaque
lr|surname|portrait|portraits|A hallway displays exactly {n} portraits, of {l}, in frames numbered 1 through {nd} from left to right.|oil|charcoal
lr|food|tray|trays|A buffet line holds exactly {n} trays, {l}, in positions 1 through {nd} from left to right.|hot|cold
lr|first|seat|guests|Exactly {n} guests, {l}, sit in a single row of seats numbered 1 through {nd} from left to right.|adult|child
lr|star|flag|flags|Exactly {n} flags, named {l}, hang in a row of poles numbered 1 through {nd} from left to right.|striped|solid
lr|company|booth|companies|At a job fair, exactly {n} companies, {l}, set up booths in a row numbered 1 through {nd} from left to right.|large|small
lr|city|postcard|postcards|Exactly {n} postcards, from {l}, are pinned in a row numbered 1 through {nd} from left to right.|color|black-and-white
lr|robot|charger|robots|Exactly {n} robots, {l}, are docked in a row of chargers numbered 1 through {nd} from left to right.|cleaning|delivery
lr|boat|slip|boats|Exactly {n} boats, {l}, are moored in a row of slips numbered 1 through {nd} from left to right.|sail|motor
floor|company|company|companies|Exactly {n} companies, {l}, each occupy one floor of a {n}-story building, floors 1 through {nd} from bottom to top.|tech|legal
floor|surname|resident|residents|Exactly {n} residents, {l}, each live on a different floor of a {n}-floor building, floors 1 through {nd} from bottom to top.|owner|renter
floor|title|exhibit|exhibits|A museum places exactly {n} exhibits, {l}, one per floor on floors 1 through {nd} of its tower, bottom to top.|permanent|traveling
floor|first|office|lawyers|Exactly {n} lawyers, {l}, each have an office on a different floor of a {n}-floor building, bottom to top.|partner|associate
floor|animal|habitat|habitats|A vertical aquarium has exactly {n} levels, numbered 1 through {nd} from bottom to top, one each for {l}.|warm|cold
floor|music|studio|studios|Exactly {n} recording studios, for {l}, occupy floors 1 through {nd} of a building, one per floor, bottom to top.|live|digital
race|first|runner|runners|Exactly {n} runners, {l}, finish a race. There are no ties.|amateur|professional
race|surname|baker|bakers|A judge ranks exactly {n} bakers, {l}, from first place to last, with no ties.|home|professional
race|city|city|cities|A magazine ranks exactly {n} cities, {l}, from first place to last in its travel list, with no ties.|coastal|inland
race|boat|boat|boats|Exactly {n} boats, {l}, finish a regatta. There are no ties.|wooden|fiberglass
race|robot|robot|robots|Exactly {n} robots, {l}, finish a maze challenge. There are no ties.|wheeled|legged
race|animal|dog|dogs|Exactly {n} dogs, named {l}, finish an agility course. There are no ties.|large|small
race|first|swimmer|swimmers|Exactly {n} swimmers, {l}, finish a 100-meter race. There are no ties.|junior|senior
race|title|film|films|A critics' poll ranks exactly {n} films, {l}, from first place to last, with no ties.|foreign|domestic
race|food|recipe|recipes|A chili cook-off ranks exactly {n} recipes, {l}, from first place to last, with no ties.|spicy|mild
race|company|app|apps|An app store chart ranks exactly {n} apps, by {l}, from first place to last, with no ties.|free|paid
rank|surname|student|students|A debate coach ranks exactly {n} students, {l}, from 1 to {nd}, with no ties.|first-year|second-year
rank|title|song|songs|A music blog ranks exactly {n} songs, {l}, from 1 to {nd}, with no ties.|new|older
rank|gem|stone|stones|An appraiser ranks exactly {n} stones, {l}, by value from 1 to {nd}, with no ties.|cut|uncut
rank|star|star|stars|An astronomer ranks exactly {n} stars, {l}, by brightness from 1 to {nd}, with no ties.|giant|dwarf
rank|first|applicant|applicants|A law school ranks exactly {n} applicants, {l}, from 1 to {nd}, with no ties.|in-state|out-of-state
rank|plant|plant|plants|A garden show ranks exactly {n} plants, {l}, from 1 to {nd}, with no ties.|potted|cut
`.trim().split('\n').map(l=>{const a=l.split('|');return{fr:a[0],pool:a[1],u:a[2],up:a[3],tx:a[4],cats:a[5]?[a[5],a[6]]:null}});

/* grouping: [pool, units, verb, text]  {q} {n} {l} */
const GRP_SC=`
first|swimmers|selected|A coach will select {q} of {n} swimmers, {l}, for a relay team.
surname|council members|appointed|{Q} of {n} council members, {l}, will be appointed to a budget committee.
city|cities|visited|A traveler will visit {q} of {n} cities, {l}, on a trip.
title|paintings|exhibited|A gallery will exhibit {q} of {n} paintings, {l}.
plant|flowers|planted|A gardener will plant {q} of {n} kinds of flowers, {l}.
food|dishes|offered|A food truck will offer {q} of {n} dishes, {l}, on its menu.
music|genres|featured|A festival will feature {q} of {n} music genres, {l}.
company|startups|funded|An investor will fund {q} of {n} startups, {l}.
animal|animals|adopted|A family will adopt {q} of {n} rescue animals, {l}.
surname|jurors|seated|{Q} of {n} potential jurors, {l}, will be seated on a panel.
first|musicians|hired|A band will hire {q} of {n} session musicians, {l}.
surname|associates|promoted|A law firm will promote {q} of {n} associates, {l}.
first|students|admitted|A seminar will admit {q} of {n} students, {l}.
gem|stones|used|A jeweler will use {q} of {n} stones, {l}, in a necklace.
title|novels|assigned|A professor will assign {q} of {n} novels, {l}, for a course.
city|cities|chosen|A conference organizer will choose {q} of {n} cities, {l}, as host sites.
food|dishes|chosen|A caterer will choose {q} of {n} dishes, {l}, for a party menu.
star|stars|photographed|An astronomer will photograph {q} of {n} stars, {l}, tonight.
first|volunteers|chosen|A charity will choose {q} of {n} volunteers, {l}, to lead events.
surname|witnesses|called|A prosecutor will call {q} of {n} witnesses, {l}, to testify.
company|vendors|hired|A school will hire {q} of {n} vendors, {l}, for a fair.
robot|robots|deployed|A warehouse will deploy {q} of {n} robots, {l}, for a night shift.
boat|boats|entered|A sailing club will enter {q} of {n} boats, {l}, in a regatta.
plant|herbs|grown|A chef will grow {q} of {n} herbs and plants, {l}, in a window box.
animal|species|studied|A biologist will study {q} of {n} species, {l}, this season.
music|genres|taught|A music school will teach {q} of {n} genres, {l}, this term.
first|players|picked|A captain will pick {q} of {n} players, {l}, for a team.
surname|authors|invited|A book fair will invite {q} of {n} authors, {l}.
title|films|screened|A film club will screen {q} of {n} films, {l}.
gem|minerals|displayed|A museum will display {q} of {n} minerals, {l}.
city|branches|opened|A bank will open branches in {q} of {n} cities, {l}.
food|desserts|served|A wedding caterer will serve {q} of {n} desserts, {l}.
first|interns|hired|A senator's office will hire {q} of {n} interns, {l}.
surname|clerks|selected|A judge will select {q} of {n} clerk applicants, {l}.
company|apps|featured|An app store will feature {q} of {n} apps, by {l}.
`.trim().split('\n').map(l=>{const a=l.split('|');return{pool:a[0],up:a[1],v:a[2],tx:a[3]}});

/* assignment: [pool, units, group noun, group nouns, two groups, three groups, "on" phrase with {g}, same, different, text] */
const DST_SC=`
first|volunteers|shift|shifts|morning,evening|morning,afternoon,evening|on the {g} shift|on the same shift|on different shifts|Exactly {n} volunteers, {l}, are each assigned to exactly one shift: {gs}.
surname|students|team|teams|red,blue|red,blue,green|on the {g} team|on the same team|on different teams|Exactly {n} students, {l}, are each placed on exactly one of the {gs} teams.
title|paintings|room|rooms|Room 1,Room 2|Room 1,Room 2,Room 3|in {g}|in the same room|in different rooms|A museum hangs exactly {n} paintings, {l}, each in exactly one room: {gs}.
surname|engineers|project|projects|Atlas,Comet|Atlas,Comet,Nova|on Project {g}|on the same project|on different projects|Exactly {n} engineers, {l}, are each assigned to exactly one project: {gs}.
food|dishes|day|days|Saturday,Sunday|Friday,Saturday,Sunday|served on {g}|served on the same day|served on different days|A pop-up restaurant serves exactly {n} dishes, {l}, each on exactly one day: {gs}.
city|cities|trip|trips|spring,fall|spring,summer,fall|visited in the {g}|visited on the same trip|visited on different trips|A photographer will visit exactly {n} cities, {l}, each on exactly one trip: {gs}.
animal|animals|enclosure|enclosures|north,south|north,east,south|in the {g} enclosure|in the same enclosure|in different enclosures|A wildlife park places exactly {n} animals, {l}, each in exactly one enclosure: {gs}.
surname|lawyers|case|cases|Adams,Baker|Adams,Baker,Cole|on the {g} case|on the same case|on different cases|Exactly {n} lawyers, {l}, are each staffed on exactly one case: {gs}.
first|campers|cabin|cabins|Pine,Oak|Pine,Oak,Birch|in {g} cabin|in the same cabin|in different cabins|Exactly {n} campers, {l}, each sleep in exactly one cabin: {gs}.
first|students|bus|buses|Bus 1,Bus 2|Bus 1,Bus 2,Bus 3|on {g}|on the same bus|on different buses|Exactly {n} students, {l}, each ride exactly one bus: {gs}.
company|companies|panel|panels|morning,afternoon|morning,midday,afternoon|on the {g} panel|on the same panel|on different panels|Exactly {n} companies, {l}, each present on exactly one panel: {gs}.
plant|plants|bed|beds|east,west|east,center,west|in the {g} bed|in the same bed|in different beds|A gardener plants exactly {n} plants, {l}, each in exactly one bed: {gs}.
gem|stones|ring|rings|gold,silver|gold,silver,platinum|on the {g} ring|on the same ring|on different rings|A jeweler sets exactly {n} stones, {l}, each on exactly one ring: {gs}.
music|genres|stage|stages|main,side|main,side,tent|on the {g} stage|on the same stage|on different stages|A festival books exactly {n} genres, {l}, each on exactly one stage: {gs}.
title|books|shelf|shelves|top,bottom|top,middle,bottom|on the {g} shelf|on the same shelf|on different shelves|Exactly {n} books, {l}, are each placed on exactly one shelf: {gs}.
surname|clerks|judge|judges|Judge Hart,Judge Ruiz|Judge Hart,Judge Ruiz,Judge Webb|assigned to {g}|assigned to the same judge|assigned to different judges|Exactly {n} law clerks, {l}, are each assigned to exactly one judge: {gs}.
robot|robots|zone|zones|loading,storage|loading,storage,shipping|in the {g} zone|in the same zone|in different zones|Exactly {n} robots, {l}, each work in exactly one zone: {gs}.
city|offices|region|regions|East,West|East,Central,West|in the {g} region|in the same region|in different regions|A company opens exactly {n} offices, in {l}, each grouped into exactly one region: {gs}.
first|players|squad|squads|gold,black|gold,black,white|on the {g} squad|on the same squad|on different squads|Exactly {n} players, {l}, are each placed on exactly one squad: {gs}.
food|dishes|course|courses|lunch,dinner|breakfast,lunch,dinner|served at {g}|served at the same meal|served at different meals|A retreat serves exactly {n} dishes, {l}, each at exactly one meal: {gs}.
boat|boats|race|races|first,second|first,second,third|in the {g} race|in the same race|in different races|Exactly {n} boats, {l}, each sail in exactly one race: the {gs}.
star|stars|night|nights|Friday,Saturday|Thursday,Friday,Saturday|observed on {g}|observed on the same night|observed on different nights|An observatory will observe exactly {n} stars, {l}, each on exactly one night: {gs}.
animal|animals|vet|vets|Dr. Lin,Dr. Ross|Dr. Lin,Dr. Ross,Dr. Shaw|seen by {g}|seen by the same vet|seen by different vets|Exactly {n} animals, {l}, are each seen by exactly one vet: {gs}.
surname|delegates|committee|committees|finance,policy|finance,policy,outreach|on the {g} committee|on the same committee|on different committees|Exactly {n} delegates, {l}, each serve on exactly one committee: {gs}.
`.trim().split('\n').map(l=>{const a=l.split('|');return{pool:a[0],up:a[1],gu:a[2],gus:a[3],g2:a[4].split(','),g3:a[5].split(','),on:a[6],same:a[7],diff:a[8],tx:a[9]}});

const CLOSE=['The order meets these conditions:','The following conditions apply:','The order must satisfy the following conditions:','The arrangement is subject to these conditions:','The following restrictions hold:'];
const CLOSE_G=['The selection meets these conditions:','The following conditions apply:','The choice is subject to these restrictions:','The following must hold:'];
const CLOSE_D=['The assignment meets these conditions:','The following conditions apply:','The assignment is subject to these restrictions:','The following must hold:'];

/* ---------- endless mode: procedural names ---------- */
const SN_A=W_(`Ash,Bar,Beck,Black,Bram,Brook,Burn,Cald,Carl,Chat,Clay,Cog,Cran,Dal,Dar,Den,Dun,East,Ell,Fair,Fal,Fen,Fern,Gal,Gar,Glen,Gold,Gran,Ham,Hart,Haw,Hol,Kel,Ken,Kings,Kirk,Lang,Lath,Lind,Lock,Marl,Mel,Mill,Mor,North,Oak,Old,Pem,Pres,Rad,Red,Ros,Rush,Sand,Shel,Stan,Stam,Sum,Thorn,Tre,Under,Wal,Wat,Wex,Whit,Wil,Win,York,Ever,Ives,Quen,Ux,Zel`);
const SN_B=W_(`by,dale,den,field,ford,gate,ham,hurst,ley,low,man,mere,mont,more,ridge,shaw,stead,stone,ton,wall,well,wick,win,wood,worth,brook,combe,croft`);
const SY_A=W_(`Ka,Lo,Mi,Ra,Ve,Zo,Ta,Ne,Si,Da,Fe,Ba,Jo,Ki,Le,Ma,No,Pa,Ri,Sa,To,Va,Xa,Ya,Ze,Ae,Il,Or,Ul,Qa,Ha,Ga,Wy,Cy`);
const SY_B=W_(`ri,lo,na,vi,el,so,ra,mi,ta,le,ni,ro,sa,de,ka,lu,vo,ze,ma,ti,ra`);
const SY_C=W_(`n,ra,l,s,th,x,r,na,ne,ia,on,is,ar,el,or,us,ix,en`);
const genSurnames=()=>gen2(SN_A,SN_B).map(cap1);
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
function coined(){const o=new Set();for(const a of SY_A)for(const b of SY_B)for(const c of SY_C){const w=a+b+c;if(!/([aeiouy])\1|[aeiouy]{3}/i.test(w))o.add(w)}return[...o]}
POOLS.surname=[...new Set([...POOLS.surname,...genSurnames()])];
POOLS.coined=coined();

/* ---------- endless mode: procedural scenarios ---------- */
/* people actors for time ordering: phrase|unit|units */
const ACT_P=`A talk show host will interview|guest|guests
A hiring manager will interview|candidate|candidates
A doctor will see|patient|patients
A casting director will audition|actor|actors
A judge will hear testimony from|witness|witnesses
A barber will give haircuts to|customer|customers
A photographer will photograph|model|models
A recruiter will call|applicant|applicants
A podcast host will interview|guest|guests
A mentor will advise|mentee|mentees
A coach will meet with|athlete|athletes
A professor will hear presentations from|student|students
A dentist will see|patient|patients
A tailor will fit|client|clients
A tattoo artist will tattoo|client|clients
An advisor will meet with|student|students
A senator will meet with|constituent|constituents
A journalist will interview|source|sources
A gallery owner will meet with|artist|artists
A tutor will tutor|student|students
A vet will examine the pets of|owner|owners
A notary will meet with|client|clients
A chess master will play|challenger|challengers
A radio DJ will take calls from|listener|listeners
A conference will hear keynotes from|speaker|speakers
A comedy club will feature|comedian|comedians
A pianist will accompany|singer|singers
A driving instructor will test|student|students
A personal trainer will train|client|clients
A defense attorney will meet with|client|clients
A wedding planner will meet with|couple|couples
A ballet teacher will evaluate|dancer|dancers
A science fair judge will visit|student|students
A news anchor will introduce|reporter|reporters
A mayor will meet with|resident|residents
A dean will interview|applicant|applicants`.split('\n').map(l=>l.split('|'));
/* thing actors: phrase|unit|units|pool */
const ACT_T=`A DJ will play|track|tracks|music
A streaming service will release|film|films|title
A publisher will release|novel|novels|title
A podcast will publish|episode|episodes|title
A bakery will feature|pastry|pastries|food
A food critic will review|dish|dishes|food
A travel vlogger will visit|city|cities|city
A cruise ship will stop at|port|ports|city
A zookeeper will feed|animal|animals|animal
A florist will arrange|flower|flowers|plant
A jeweler will appraise|stone|stones|gem
An astronomer will observe|star|stars|star
A factory will test|robot|robots|robot
A harbor master will inspect|boat|boats|boat
An investor will review|startup|startups|company
A tech blog will review|app|apps|company
A museum will unveil|painting|paintings|title
A theater will stage|play|plays|title
A gardener will prune|plant|plants|plant
A sommelier will pair wines with|course|courses|food
A choir will perform|piece|pieces|music
A band will rehearse|song|songs|title
A wildlife show will feature|animal|animals|animal
A fantasy author will introduce|character|characters|coined
A starship will visit|planet|planets|coined
A game studio will release|game|games|coined
A naturalist will catalog|species|species|coined
An archive will digitize|manuscript|manuscripts|title
A cartographer will map|island|islands|coined
A brewery will release|beer|beers|boat`.split('\n').map(l=>l.split('|'));
const SEQ=['one at a time','one after another','one at a time, in sequence','one per day on {n} consecutive days','one per week for {n} consecutive weeks','one per hour, in sequence','in {n} consecutive slots'];
/* grouping: phrase (before "{q} of {n}") | units | past participle | pool */
const GRP_GEN=`A coach will select|athletes|selected|person
A committee will shortlist|candidates|shortlisted|person
A law school will admit|applicants|admitted|person
A director will cast|actors|cast|person
A foundation will award grants to|nonprofits|funded|company
A newspaper will profile|founders|profiled|person
A professor will invite|students|invited|person
A host will invite|friends|invited|person
A captain will draft|players|drafted|person
A union will nominate|members|nominated|person
A mayor will appoint|advisors|appointed|person
A festival will book|bands|booked|title
A curator will acquire|paintings|acquired|title
A library will purchase|books|purchased|title
A chef will use|ingredients|used|food
A caterer will prepare|dishes|prepared|food
A tour company will include|cities|included|city
An airline will add routes to|cities|added|city
A park will introduce|species|introduced|animal
A landscaper will plant|shrubs|planted|plant
A collector will buy|stones|bought|gem
A telescope team will track|stars|tracked|star
A navy will commission|ships|commissioned|boat
A warehouse will activate|robots|activated|robot
An accelerator will accept|startups|accepted|company
A streaming service will renew|series|renewed|title
A game jam will feature|games|featured|coined
An explorer will chart|islands|charted|coined
A council will recognize|clans|recognized|coined`.split('\n').map(l=>l.split('|'));
const GRP_PURPOSE=['','',' for the coming season',' this year',' for a special event',' for a new program',' for a showcase'];
/* assignment containers: group noun | plural | preposition */
const BOX=`team|teams|on
shift|shifts|on
table|tables|at
room|rooms|in
bus|buses|on
cabin|cabins|in
panel|panels|on
workshop|workshops|in
squad|squads|on
crew|crews|on
track|tracks|on
committee|committees|on
section|sections|in
van|vans|in
booth|booths|at
studio|studios|in
lab|labs|in
patrol|patrols|on
pod|pods|in
wing|wings|in`.split('\n').map(l=>l.split('|'));
const BOX_T=`room|rooms|in
section|sections|in
zone|zones|in
batch|batches|in
round|rounds|in
lot|lots|in
display|displays|in
series|series|in
wave|waves|in
group|groups|in`.split('\n').map(l=>l.split('|'));
const LABELS=[['red','blue','green'],['gold','silver','bronze'],['A','B','C'],['1','2','3'],['north','central','south'],['east','west','central'],['Alpha','Beta','Gamma'],['morning','afternoon','evening'],['Monday','Wednesday','Friday'],['spring','summer','fall'],['Falcon','Heron','Osprey'],['Cedar','Maple','Pine'],['Atlas','Comet','Nova'],['ruby','jade','amber']];
const DST_UNITS=`person|people
person|volunteers
person|students
person|workers
person|campers
person|delegates
person|scouts
person|nurses
person|engineers
person|reporters
title|projects
food|dishes
animal|animals
robot|robots
boat|boats
coined|recruits`.split('\n').map(l=>l.split('|'));

/* Logic Arcade puzzle engine: game generation, solver and question builder. Needs data.js first. */
let rng=Math.random;
const seedR=a=>{a>>>=0;rng=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=n=>Math.floor(rng()*n),pick=a=>a[ri(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const ORD=['first','second','third','fourth','fifth','sixth','seventh','eighth'];
const NUM=['zero','one','two','three','four','five','six','seven','eight'];
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const LET='ABCDE';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const andList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} and ${a[1]}`:a.slice(0,-1).join(', ')+', and '+a[a.length-1];
const orList=a=>a.length<2?String(a[0]??''):a.length===2?`${a[0]} or ${a[1]}`:a.slice(0,-1).join(', ')+', or '+a[a.length-1];

/* fresh names with distinct first letters (sketch tiles use the first letter) */
const PEOPLE=p=>p==='surname'||p==='first'||p==='person'?(rng()<.6?'surname':'first'):p;
/* endless scenarios assembled from parts */
const CAT_P=[['returning','new'],['local','visiting'],['senior','junior'],['remote','in-person'],['experienced','first-time'],['morning','evening']];
const CAT_T=[['new','classic'],['large','small'],['domestic','imported'],['bright','dark'],['long','short'],['rare','common']];
function procOrder(){
  const day=rng()<.25;
  if(rng()<.5){const[ph,u,up]=pick(ACT_P);return{fr:day?'day':'time',pool:'person',u,up,tx:`${ph} exactly {n} ${up}, {l}, ${day?'one per day from {days}':pick(SEQ)}.`,cats:pick(CAT_P)}}
  const[ph,u,up,pool]=pick(ACT_T);return{fr:day?'day':'time',pool,u,up,tx:`${ph} exactly {n} ${up}, {l}, ${day?'one per day from {days}':pick(SEQ)}.`,cats:pick(CAT_T)};
}
function procGroup(){const[ph,up,v,pool]=pick(GRP_GEN);return{pool,up,v,tx:`${ph} {q} of {n} ${up}, {l}${pick(GRP_PURPOSE)}.`}}
function procDist(){
  const[pool,up]=pick(DST_UNITS),[gu,gus,pre]=pick(pool==='person'?BOX:BOX_T),L=pick(LABELS),short=/^[A-Z0-9]$/.test(L[0]);
  const on=short?`${pre} ${gu} {g}`:`${pre} the {g} ${gu}`;
  return{pool,up,gu,gus,g2:L.slice(0,2),g3:L,on,same:`${pre} the same ${gu}`,diff:`${pre} different ${gus}`,tx:`Exactly {n} ${up}, {l}, are each assigned to exactly one ${gu}: {gs}.`};
}
function drawNames(pool,n){
  const L=POOLS[pool],used=new Set(),out=[];
  for(let t=0;t<4000&&out.length<n;t++){const w=L[ri(L.length)],c=w[0].normalize('NFD')[0].toUpperCase();if(!used.has(c)){used.add(c);out.push(w)}}
  return out.sort();
}
const fill=(tx,o)=>tx.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m);

/* ---------- ordering frames ---------- */
const FR={
 time:{bef:'earlier than',imm:'immediately before',adj:'consecutive',pw:(k,n)=>k===n-1?'last':ORD[k],the:(k,u,n)=>`The ${k===n-1?'last':ORD[k]} ${u}`,ord:'from first to last',ext:(h,x)=>`What is the ${h?'latest':'earliest'} that ${x} could be?`},
 day:{bef:'earlier in the week than',imm:'on the day immediately before',adj:'on consecutive days',pw:k=>`on ${DAYS[k]}`,the:(k,u)=>`The ${u} on ${DAYS[k]}`,ord:'from the first day to the last',ext:(h,x)=>`What is the ${h?'latest':'earliest'} day ${x} could be scheduled?`},
 lr:{bef:'to the left of',imm:'immediately to the left of',adj:'next to each other',pw:k=>`in position ${k+1}`,the:(k,u)=>`The ${u} in position ${k+1}`,ord:'from left to right',ext:(h,x)=>`What is the ${h?'rightmost':'leftmost'} position ${x} could be in?`},
 floor:{bef:'on a lower floor than',imm:'on the floor immediately below',adj:'on adjacent floors',pw:k=>`on floor ${k+1}`,the:(k,u)=>`The ${u} on floor ${k+1}`,ord:'from the bottom floor to the top',ext:(h,x)=>`What is the ${h?'highest':'lowest'} floor ${x} could be on?`},
 race:{bef:'ahead of',imm:'immediately ahead of',adj:'in consecutive places',pw:(k,n)=>k===n-1?'in last place':`in ${ORD[k]} place`,the:(k,u,n)=>`The ${u} in ${k===n-1?'last':ORD[k]} place`,ord:'from first place to last',ext:(h,x)=>`What is the ${h?'worst':'best'} place ${x} could finish in?`},
 rank:{bef:'ranked higher than',imm:'ranked immediately above',adj:'ranked consecutively',pw:(k,n)=>k===n-1?'ranked last':`ranked ${ORD[k]}`,the:(k,u,n)=>`The ${u} ranked ${k===n-1?'last':ORD[k]}`,ord:'from highest ranked to lowest',ext:(h,x)=>`What is the ${h?'lowest':'highest'} that ${x} could be ranked?`}
};

/* ---------- solver ---------- */
const PC={};
function perms(n){
  if(PC[n])return PC[n];
  const out=[],a=range(n);
  const rec=k=>{if(k===n){const p=Array(n);a.forEach((e,i)=>p[e]=i);p.o=a.slice();out.push(p);return}
    for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];rec(k+1);[a[k],a[i]]=[a[i],a[k]]}};
  rec(0);return PC[n]=out;
}
function solve(W,R,lo,hi){
  const full=(1<<R.length)-1,M=new Uint8Array(W.length),S=[],near=Array(R.length).fill(0);
  for(let i=0;i<W.length;i++){let m=0;for(let j=0;j<R.length;j++)if(R[j].f(W[i]))m|=1<<j;M[i]=m;
    const miss=full^m;if(!miss)S.push(i);else if(!(miss&(miss-1)))near[31-Math.clz32(miss)]++}
  if(S.length<lo||S.length>hi||near.some(x=>!x))return null;
  return{W,R,M,S,full,near};
}
function build(W,mk,nr,lo,hi){
  for(let t=0;t<900;t++){
    const R=[],seen=new Set();let g=0;
    while(R.length<nr&&g++<60){const r=mk();if(r&&!seen.has(r.s)){seen.add(r.s);R.push(r)}}
    const s=solve(W,R,lo,hi);if(s)return s;
  }
  for(let t=0;t<2000;t++){const R=range(nr).map(mk).filter(Boolean);const s=solve(W,R,1,W.length/4);if(s)return s}
  return solve(W,[{f:()=>true,s:'No extra conditions.'}],1,1e9);
}
const pk=(a,b)=>`${Math.min(a,b)},${Math.max(a,b)}`;
const I=(s,i)=>s>>i&1;

/* ---------- ordering (with optional categories) ---------- */
function oRule(n,N,sc,F,pw,C){
  const [x,y,z,w]=shuf(range(n)),end=pick([0,n-1]),one=d=>d===1?`one ${sc.u} is`:`${NUM[d]} ${sc.up} are`;
  const types=['b','b','b','i','i','na','ad','gap','nat','nat','at','c','c','cp','e','bt','b2','xo','ne2','un','af'];
  if(C)types.push('nc','nc','endc','endc','xb','ca');
  switch(pick(types)){
    case 'b':return{k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is ${F.bef} ${N(y)}.`};
    case 'i':return{k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is ${F.imm} ${N(y)}.`};
    case 'na':return{f:p=>Math.abs(p[x]-p[y])!==1,s:`${N(x)} and ${N(y)} are not ${F.adj}.`};
    case 'ad':return{f:p=>Math.abs(p[x]-p[y])===1,s:`${N(x)} and ${N(y)} are ${F.adj}.`};
    case 'gap':{const d=1+ri(2);return{f:p=>Math.abs(p[x]-p[y])===d+1,s:`Exactly ${one(d)} between ${N(x)} and ${N(y)}.`}}
    case 'nat':return{k:`n${x},${end}`,f:p=>p[x]!==end,s:`${N(x)} is not ${pw(end)}.`};
    case 'at':{const k=ri(n);return{k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}.`}}
    case 'c':return{f:p=>!(p[x]<p[y])||p[z]<p[w],s:`If ${N(x)} is ${F.bef} ${N(y)}, then ${N(z)} is ${F.bef} ${N(w)}.`};
    case 'cp':{const k=ri(n);return{f:p=>p[x]!==k||p[y]<p[z],s:`If ${N(x)} is ${pw(k)}, then ${N(y)} is ${F.bef} ${N(z)}.`}}
    case 'e':return{f:p=>p[x]===end||p[y]===end,s:`Either ${N(x)} or ${N(y)} is ${pw(end)}.`};
    case 'bt':return{f:p=>(p[y]<p[x]&&p[x]<p[z])||(p[z]<p[x]&&p[x]<p[y]),s:`${N(x)} is somewhere between ${N(y)} and ${N(z)}.`};
    case 'b2':return{f:p=>p[x]<p[y]&&p[x]<p[z],s:`${N(x)} is ${F.bef} both ${N(y)} and ${N(z)}.`};
    case 'xo':return{f:p=>(p[x]<p[y])!==(p[x]<p[z]),s:`${N(x)} is ${F.bef} ${N(y)} or ${F.bef} ${N(z)}, but not both.`};
    case 'ne2':return{f:p=>p[x]!==end&&p[y]!==end,s:`Neither ${N(x)} nor ${N(y)} is ${pw(end)}.`};
    case 'un':return{f:p=>p[x]<p[y]||p[z]<p[w],s:`Unless ${N(x)} is ${F.bef} ${N(y)}, ${N(z)} is ${F.bef} ${N(w)}.`};
    case 'nc':return{f:p=>{for(let i=0;i<n-1;i++)if(!C.a[p.o[i]]&&!C.a[p.o[i+1]])return false;return true},s:`No two ${C.b} ${sc.up} are ${F.adj}.`};
    case 'endc':{const isA=rng()<.5;return{f:p=>C.a[p.o[end]]===isA,s:`${F.the(end,sc.u,n)} is ${isA?C.A:C.b}.`}}
    case 'xb':{const xs=range(n).filter(i=>C.a[i]);const v=pick(xs);return{f:p=>range(n).every(j=>C.a[j]||p[v]<p[j]),s:`${N(v)} is ${F.bef} every ${C.b} ${sc.u}.`}}
    case 'ca':{const ys=range(n).filter(i=>!C.a[i]);const v=pick(ys);return{f:p=>[p.o[p[v]-1],p.o[p[v]+1]].some(j=>j!==undefined&&C.a[j]),s:`${N(v)} is ${F.adj.startsWith('on ')||F.adj.startsWith('in ')?'next to':'next to'} at least one ${C.A} ${sc.u}.`}}
    default:return{f:p=>!(p[y]===p[x]+1||p[x]===p[y]+1)||p[z]<p[x],s:`If ${N(x)} and ${N(y)} are ${F.adj}, then ${N(z)} is ${F.bef} ${N(x)}.`};
  }
}
function buildOrder(d){
  const sc=rng()<.55?procOrder():pick(ORD_SC),F=FR[sc.fr],n=[5+ri(2),6+ri(2),7][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,16],[2,12],[2,9]][d];
  const E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],pw=k=>F.pw(k,n);
  let C=null,catTx='';
  if(sc.cats&&rng()<.45){const k=2+ri(Math.max(1,Math.floor(n/2)-1)),A=shuf(range(n)).slice(0,k).sort((a,b)=>a-b),a=range(n).map(i=>A.includes(i));
    C={a,A:sc.cats[0],b:sc.cats[1]};catTx=` ${andList(A.map(N))} are ${C.A} ${sc.up}; the others are ${C.b}.`}
  const W=perms(n),G=build(W,()=>oRule(n,N,sc,F,pw,C),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const k of range(n))st.push({k:`a${x},${k}`,f:p=>p[x]===k,s:`${N(x)} is ${pw(k)}`,c:1});
  for(const x of range(n))for(const y of range(n))if(x!==y){
    st.push({k:`b${x},${y}`,f:p=>p[x]<p[y],s:`${N(x)} is ${F.bef} ${N(y)}`,c:1});
    st.push({k:`i${x},${y}`,f:p=>p[y]===p[x]+1,s:`${N(x)} is ${F.imm} ${N(y)}`,c:1});
  }
  if(C)for(const k of range(n)){st.push({k:`ca${k}`,f:p=>C.a[p.o[k]],s:`${F.the(k,sc.u,n)} is ${C.A}`});st.push({k:`cb${k}`,f:p=>!C.a[p.o[k]],s:`${F.the(k,sc.u,n)} is ${C.b}`})}
  const intro=fill(sc.tx,{n:NUM[n],nd:n,l:andList(E),days:`${DAYS[0]} through ${DAYS[n-1]}`})+catTx+' '+pick(CLOSE);
  return Object.assign(G,{kind:'order',n,npos:n,E,N,pw,th:sc,F,st,wd:'order',wds:'orders',
    label:C?'Ordering game with categories':'Ordering game',intro,at:(w,x)=>w[x],
    listStem:`Which one of the following could be the order of the ${sc.up}, ${F.ord}?`,
    show:p=>p.o.map(N).join(', ')});
}

/* ---------- grouping (in / out, fixed or flexible size) ---------- */
function gRule(n,N,v){
  const [x,y,z]=shuf(range(n));
  switch(pick(['ii','ii','io','io','oi','oo','iff','ino2','bb','one','atl','nb','onz','iy2','or','am1'])){
    case 'ii':return{f:s=>!I(s,x)||I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is ${v}.`};
    case 'io':return{k:`bo${pk(x,y)}`,f:s=>!I(s,x)||!I(s,y),s:`If ${N(x)} is ${v}, then ${N(y)} is not ${v}.`};
    case 'nb':return{k:`bo${pk(x,y)}`,f:s=>!I(s,x)||!I(s,y),s:`${N(x)} and ${N(y)} are not both ${v}.`};
    case 'oi':return{k:`ne${pk(x,y)}`,f:s=>I(s,x)||I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is ${v}.`};
    case 'atl':return{k:`ne${pk(x,y)}`,f:s=>I(s,x)||I(s,y),s:`At least one of ${N(x)} and ${N(y)} is ${v}.`};
    case 'oo':return{f:s=>I(s,x)||!I(s,y),s:`If ${N(x)} is not ${v}, then ${N(y)} is not ${v}.`};
    case 'iff':return{f:s=>I(s,x)===I(s,y),s:`${N(x)} is ${v} if, and only if, ${N(y)} is ${v}.`};
    case 'one':return{f:s=>I(s,x)!==I(s,y),s:`Exactly one of ${N(x)} and ${N(y)} is ${v}.`};
    case 'ino2':return{f:s=>!I(s,x)||(!I(s,y)&&!I(s,z)),s:`If ${N(x)} is ${v}, then neither ${N(y)} nor ${N(z)} is ${v}.`};
    case 'onz':return{f:s=>I(s,x)||(!I(s,y)&&!I(s,z)),s:`If ${N(x)} is not ${v}, then neither ${N(y)} nor ${N(z)} is ${v}.`};
    case 'iy2':return{f:s=>!I(s,x)||(I(s,y)&&I(s,z)),s:`If ${N(x)} is ${v}, then both ${N(y)} and ${N(z)} are ${v}.`};
    case 'or':return{f:s=>!I(s,x)||I(s,y)||I(s,z),s:`If ${N(x)} is ${v}, then ${N(y)} or ${N(z)} (or both) is ${v}.`};
    case 'am1':return{f:s=>I(s,x)+I(s,y)+I(s,z)<=1,s:`At most one of ${N(x)}, ${N(y)}, and ${N(z)} is ${v}.`};
    default:return{f:s=>!(I(s,x)&&I(s,y))||I(s,z),s:`If both ${N(x)} and ${N(y)} are ${v}, then ${N(z)} is ${v}.`};
  }
}
function buildGroup(d){
  const sc=rng()<.55?procGroup():pick(GRP_SC),n=[5+ri(2),6+ri(2),7+ri(2)][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,11],[2,9]][d];
  const K=Math.max(2,Math.min(n-2,Math.round(n/2)+ri(3)-1));
  const mode=rng()<.6?'ex':rng()<.5?'al':'rg',K2=Math.min(n-1,K+1+ri(2));
  const ok=c=>mode==='ex'?c===K:mode==='al'?c>=K&&c<n:c>=K&&c<=K2;
  const q=mode==='ex'?`exactly ${NUM[K]}`:mode==='al'?`at least ${NUM[K]}`:`at least ${NUM[K]} but no more than ${NUM[K2]}`;
  const E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],v=sc.v;
  const W=[];for(let s=0;s<1<<n;s++){let c=0,t=s;while(t){c+=t&1;t>>=1}if(ok(c))W.push(s)}
  const G=build(W,()=>gRule(n,N,v),nr,lo,hi);
  const st=[];
  for(const x of range(n)){st.push({k:`in${x}`,f:s=>I(s,x)===1,s:`${N(x)} is ${v}`,c:1});st.push({k:`out${x}`,f:s=>!I(s,x),s:`${N(x)} is not ${v}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`bo${x},${y}`,f:s=>I(s,x)&&I(s,y),s:`${N(x)} and ${N(y)} are both ${v}`,pair:`${N(x)} and ${N(y)}`});
    st.push({k:`ne${x},${y}`,f:s=>!I(s,x)&&!I(s,y),s:`Neither ${N(x)} nor ${N(y)} is ${v}`});
  }
  const pc=s=>{let c=0;while(s){c+=s&1;s>>=1}return c};
  if(mode!=='ex')for(let c=K;c<=n;c++)if(ok(c))st.push({k:`sz${c}`,f:s=>pc(s)===c,s:`Exactly ${NUM[c]} ${sc.up} are ${v}`,c:1});
  const intro=fill(sc.tx,{q,Q:cap(q),n:NUM[n],nd:n,l:andList(E)})+' '+pick(CLOSE_G);
  return Object.assign(G,{kind:'group',n,K,mode,E,N,v,th:sc,st,wd:'selection',wds:'selections',pc,
    label:'Grouping game',intro,
    listStem:`Which one of the following could be a complete and accurate list of the ${sc.up} ${v}?`,
    outStem:`Which one of the following could be a complete and accurate list of the ${sc.up} NOT ${v}?`,
    pairStem:`Which one of the following is a pair of ${sc.up} that CANNOT both be ${v}?`,pairOk:`Both can be ${v}`,
    show:s=>E.filter((_,i)=>I(s,i)).join(', ')||'none',showOut:s=>E.filter((_,i)=>!I(s,i)).join(', ')||'none'});
}

/* ---------- assignment (to 2 or 3 groups) ---------- */
function dRule(n,N,th,gs,on){
  const m=gs.length,[x,y,z]=shuf(range(n)),g=ri(m),h=ri(m);
  switch(pick(['sm','sm','df','df','at','nat','ia','ia','in','is','mo','al','sz'])){
    case 'sm':return{k:`s${pk(x,y)}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${th.same}.`};
    case 'df':return{k:`d${pk(x,y)}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${th.diff}.`};
    case 'at':return{k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}.`};
    case 'nat':return m<3?null:{k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}.`};
    case 'ia':return{f:a=>a[x]!==g||a[y]===h,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is ${on(h)}.`};
    case 'in':return{f:a=>a[x]!==g||a[y]!==g,s:`If ${N(x)} is ${on(g)}, then ${N(y)} is not ${on(g)}.`};
    case 'is':return{f:a=>a[x]!==a[y]||a[z]===g,s:`If ${N(x)} and ${N(y)} are ${th.same}, then ${N(z)} is ${on(g)}.`};
    case 'al':return{f:a=>a[x]===g||a[y]===g,s:`At least one of ${N(x)} and ${N(y)} is ${on(g)}.`};
    case 'sz':return m<3?null:{f:a=>a[x]===a[y]||a[x]===a[z]||a[y]===a[z]?!(a[x]===a[y]&&a[y]===a[z]):false,s:`Exactly two of ${N(x)}, ${N(y)}, and ${N(z)} are ${th.same}.`};
    default:{if(g===h)return null;return{f:a=>a.filter(v=>v===g).length>a.filter(v=>v===h).length,s:`More ${th.up} are ${on(g)} than ${on(h)}.`}}
  }
}
function buildDist(d){
  const sc=rng()<.55?procDist():pick(DST_SC),m=d===0?2:d===1?2+ri(2):3,n=[5,5+ri(2),6+ri(2)][d],nr=[3,4,5][d]+ri(2),[lo,hi]=[[3,14],[2,12],[2,10]][d];
  const gs=m===2?sc.g2:sc.g3,E=drawNames(PEOPLE(sc.pool),n),N=i=>E[i],on=k=>sc.on.replace('{g}',gs[k]);
  let size,sizeTxt;
  if(m===2){const k=Math.floor(n/2)+ri(2);size=c=>c[0]===k;sizeTxt=`Exactly ${NUM[k]} of them are ${on(0)}.`}
  else{const mx=n<=5?3:3+ri(2);size=c=>c.every(v=>v>=1&&v<=mx);sizeTxt=`Each ${sc.gu} gets at least one and at most ${NUM[mx]} of them.`}
  const W=[];const tot=m**n;
  for(let s=0;s<tot;s++){const a=[],c=Array(m).fill(0);let t=s;for(let i=0;i<n;i++){a.push(t%m);c[t%m]++;t=Math.floor(t/m)}if(size(c))W.push(a)}
  const G=build(W,()=>dRule(n,N,sc,gs,on),nr,lo,hi);
  const st=[];
  for(const x of range(n))for(const g of range(m)){st.push({k:`g${x},${g}`,f:a=>a[x]===g,s:`${N(x)} is ${on(g)}`,c:1});if(m>2)st.push({k:`x${x},${g}`,f:a=>a[x]!==g,s:`${N(x)} is not ${on(g)}`,c:1})}
  for(const x of range(n))for(const y of range(n))if(x<y){
    st.push({k:`s${x},${y}`,f:a=>a[x]===a[y],s:`${N(x)} and ${N(y)} are ${sc.same}`,pair:`${N(x)} and ${N(y)}`,c:1});
    st.push({k:`d${x},${y}`,f:a=>a[x]!==a[y],s:`${N(x)} and ${N(y)} are ${sc.diff}`});
  }
  if(m>2)for(const g of range(m))for(let c=1;c<=3;c++)st.push({k:`n${g},${c}`,f:a=>a.filter(v=>v===g).length===c,s:`Exactly ${NUM[c]} of the ${sc.up} ${c>1?'are':'is'} ${on(g)}`});
  const intro=fill(sc.tx,{n:NUM[n],nd:n,l:andList(E),gs:andList(gs)})+' '+sizeTxt+' '+pick(CLOSE_D);
  return Object.assign(G,{kind:'dist',n,m,npos:m,gs,E,N,th:sc,st,wd:'assignment',wds:'assignments',on,
    label:'Assignment game',intro,pw:k=>on(k),at:(w,x)=>w[x],
    listStem:`Which one of the following could be a complete and accurate assignment of the ${sc.up} to ${sc.gus}?`,
    pairStem:`Which one of the following is a pair of ${sc.up} that CANNOT be ${sc.same}?`,pairOk:`They can be ${sc.same}`,
    show:a=>gs.map((g,k)=>`${cap(g)}: ${E.filter((_,i)=>a[i]===k).join(', ')||'none'}`).join('; ')});
}

/* ---------- questions ---------- */
const cnt=(G,st,S)=>{let c=0;for(const i of S)if(st.f(G.W[i]))c++;return c};
const ruleKeys=G=>new Set(G.R.map(r=>r.k).filter(Boolean));
const exWhere=(G,S,fn)=>G.show(G.W[pick(S.filter(i=>fn(G.W[i])))]);
function culprit(G,st,cond){
  const need=[];
  for(let j=0;j<G.R.length;j++){const b=1<<j;
    for(let i=0;i<G.W.length;i++){if((G.M[i]|b)===G.full&&st.f(G.W[i])&&(!cond||cond.f(G.W[i]))){need.push(j+1);break}}}
  const base=need.length?`Impossible: it clashes with ${need.length>1?'rules':'rule'} ${andList(need)}`:`Impossible: no ${G.wd} survives the rules with this`;
  return base+(cond?', given the new condition.':'.');
}
function pickCond(G){
  const c=shuf(G.st.filter(s=>s.c)).find(s=>{const k=cnt(G,s,G.S);return k>0&&k<G.S.length});
  return c||null;
}
const stemIf=(cond,rest)=>cond?`If ${cond.s}, ${rest}`:cap(rest);
function qList(G){
  const rs=shuf(range(G.R.length)).filter(i=>G.near[i]).slice(0,4);
  if(rs.length<4)return null;
  const ch=[{s:G.show(G.W[pick(G.S)]),ok:1,why:'Meets every rule.'}];
  for(const j of rs){const b=1<<j,c=[];G.M.forEach((m,i)=>{if(m!==G.full&&(m|b)===G.full)c.push(i)});
    ch.push({s:G.show(G.W[pick(c)]),ok:0,why:`Breaks rule ${j+1}: ${G.R[j].s}`})}
  return{cat:'list',stem:G.listStem,ch:shuf(ch)};
}
function qMust(G,cond,rest='which one of the following must be true?'){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const rk=ruleKeys(G);
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S),g:cnt(G,s,G.S)}));
  const must=all.filter(x=>x.c===S.length&&!rk.has(x.s.k)&&(!cond||x.g<G.S.length));
  const maybe=all.filter(x=>x.c>0&&x.c<S.length);
  if(!must.length||maybe.length<4)return null;
  const r=pick(must);
  const ch=[{s:r.s.s,ok:1,why:`Forced: it holds in every workable ${G.wd}${cond?' once the condition is added':''} (${S.length} in all).`}];
  for(const x of shuf(maybe).slice(0,4))ch.push({s:x.s.s,ok:0,why:`Not forced. This ${G.wd} works without it: ${exWhere(G,S,w=>!x.s.f(w))}.`});
  return{cat:cond?'cond':'must',stem:stemIf(cond,rest),ch:shuf(ch)};
}
function qCould(G,cond,rest='which one of the following could be true?'){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const can=all.filter(x=>x.c>0&&x.c<S.length),no=all.filter(x=>x.c===0);
  if(!can.length||no.length<4)return null;
  const r=pick(can);
  const ch=[{s:r.s.s,ok:1,why:`Possible, for example: ${exWhere(G,S,r.s.f)}.`}];
  for(const x of shuf(no).slice(0,4))ch.push({s:x.s.s,ok:0,why:culprit(G,x.s,cond)});
  return{cat:cond?'cond':'could',stem:stemIf(cond,rest),ch:shuf(ch)};
}
function qExcept(G,cond,rest){
  const S=cond?G.S.filter(i=>cond.f(G.W[i])):G.S;if(!S.length)return null;
  const all=G.st.filter(s=>!cond||s.k!==cond.k).map(s=>({s,c:cnt(G,s,S)}));
  const no=all.filter(x=>x.c===0),can=all.filter(x=>x.c>0&&x.c<S.length);
  if(!no.length||can.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.s,ok:1,why:culprit(G,r.s,cond)}];
  for(const x of shuf(can).slice(0,4))ch.push({s:x.s.s,ok:0,why:`This can happen: ${exWhere(G,S,x.s.f)}.`});
  return{cat:cond?'cond':'except',stem:stemIf(cond,rest),ch:shuf(ch)};
}
const EXC=['which one of the following CANNOT be true?','each of the following could be true EXCEPT:','which one of the following must be false?'];
function qComplete(G){
  const k=ri(G.npos),can=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k));
  if(can.length<2||can.length>=G.n)return null;
  const key=a=>a.slice().sort((p,q)=>p-q).join(),others=range(G.n).filter(x=>!can.includes(x));
  const opts=new Map([[key(can),can]]);let g=0;
  while(opts.size<5&&g++<80){const v=can.slice(),r=ri(3);
    if(r===0&&v.length>1)v.splice(ri(v.length),1);else if(r===1)v.push(pick(others));else{v.splice(ri(v.length),1);v.push(pick(others))}
    const kk=key(v);if(v.length&&!opts.has(kk))opts.set(kk,v)}
  if(opts.size<5)return null;
  const ck=key(can),pw=G.pw(k);
  const ch=[...opts.values()].map(v=>{
    const s=v.slice().sort((p,q)=>p-q).map(G.N).join(', ');
    if(key(v)===ck)return{s,ok:1,why:`Each of these can be ${pw}, and no other can.`};
    const extra=v.find(x=>!can.includes(x)),miss=can.find(x=>!v.includes(x));
    return{s,ok:0,why:extra!==undefined?`${G.N(extra)} can never be ${pw}.`:`Missing ${G.N(miss)}, which can be ${pw}: ${exWhere(G,G.S,w=>G.at(w,miss)===k)}.`};
  });
  return{cat:'complete',stem:`Which one of the following is a complete and accurate list of the ${G.th.up}, any one of which could be ${pw}?`,ch:shuf(ch)};
}
function qCount(G){
  const k=ri(G.npos),can=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k)),c=can.length;
  if(c<1||c>=G.n)return null;
  let lo=Math.max(1,c-ri(5));if(lo+4>G.n)lo=Math.max(1,G.n-4);
  const vals=range(5).map(i=>lo+i).filter(v=>v<=G.n);if(vals.length<5||!vals.includes(c))return null;
  const pw=G.pw(k);
  return{cat:'complete',stem:`How many of the ${G.th.up} could be ${pw}?`,ch:vals.map(v=>({s:cap(NUM[v]),ok:v===c?1:0,why:v===c?`Exactly ${NUM[c]}: ${andList(can.map(G.N))}.`:`It's ${NUM[c]}: only ${andList(can.map(G.N))} can be ${pw}.`}))};
}
function qExtreme(G){
  const x=ri(G.n),hi=rng()<.5,ps=[...new Set(G.S.map(i=>G.W[i][x]))].sort((a,b)=>a-b),ans=hi?ps[ps.length-1]:ps[0];
  if(ps.length===G.n)return null;
  let lo=Math.max(0,ans-ri(5));if(lo+5>G.n)lo=G.n-5;if(lo<0)return null;
  const vals=range(5).map(i=>lo+i);
  return{cat:'complete',stem:G.F.ext(hi,G.N(x)),ch:vals.map(v=>({s:cap(G.pw(v)),ok:v===ans?1:0,
    why:v===ans?`${G.N(x)} can be ${G.pw(v)}, for example: ${exWhere(G,G.S,p=>p[x]===v)}, and never ${hi?'further back':'further forward'}.`
      :ps.includes(v)?`${G.N(x)} can be ${G.pw(v)}, but it can also be ${G.pw(ans)}.`:`${G.N(x)} can never be ${G.pw(v)}.`}))};
}
function qPair(G){
  const prs=G.st.filter(s=>s.pair).map(s=>({s,c:cnt(G,s,G.S)}));
  const no=prs.filter(x=>x.c===0),yes=prs.filter(x=>x.c>0);
  if(!no.length||yes.length<4)return null;
  const rk=ruleKeys(G),pref=no.filter(x=>!rk.has(x.s.k)),r=pick(pref.length?pref:no);
  const ch=[{s:r.s.pair,ok:1,why:culprit(G,r.s,null)}];
  for(const x of shuf(yes).slice(0,4))ch.push({s:x.s.pair,ok:0,why:`${G.pairOk}: ${exWhere(G,G.S,x.s.f)}.`});
  return{cat:'except',stem:G.pairStem,ch:shuf(ch)};
}
function qWho(G,can){
  const k=ri(G.npos),yes=range(G.n).filter(x=>G.S.some(i=>G.at(G.W[i],x)===k)),no=range(G.n).filter(x=>!yes.includes(x)),pw=G.pw(k);
  const right=can?yes:no,wrong=can?no:yes;if(!right.length||wrong.length<4)return null;
  const r=pick(right),mk=x=>({f:w=>G.at(w,x)===k});
  const ex=x=>`${G.N(x)} can be ${pw}: ${exWhere(G,G.S,w=>G.at(w,x)===k)}.`,im=x=>culprit(G,mk(x),null);
  const ch=[{s:G.N(r),ok:1,why:can?ex(r):im(r)},...shuf(wrong).slice(0,4).map(x=>({s:G.N(x),ok:0,why:can?im(x):ex(x)}))];
  return{cat:can?'could':'except',stem:can?`Which one of the following could be ${pw}?`:`Which one of the following CANNOT be ${pw}?`,ch:shuf(ch)};
}
function qPrefix(G){
  if(G.n<6)return null;const L=3,key=p=>p.o.slice(0,L).join(),seen=new Set(G.S.map(i=>key(G.W[i])));
  const r=G.W[pick(G.S)],ch=[{s:r.o.slice(0,L).map(G.N).join(', '),ok:1,why:`Possible, for example: ${G.show(r)}.`}],used=new Set([key(r)]);
  for(let g=0;g<200&&ch.length<5;g++){const t=shuf(range(G.n)).slice(0,L),kk=t.join();if(seen.has(kk)||used.has(kk))continue;used.add(kk);
    ch.push({s:t.map(G.N).join(', '),ok:0,why:culprit(G,{f:p=>p.o[0]===t[0]&&p.o[1]===t[1]&&p.o[2]===t[2]},null)})}
  if(ch.length<5)return null;
  return{cat:'list',stem:`Which one of the following could be an accurate list of the ${G.th.up} ${G.pw(0)}, ${G.pw(1)}, and ${G.pw(2)}, respectively?`,ch:shuf(ch)};
}
function qOutList(G){
  const q=qList(G);if(!q)return null;
  const back=new Map(G.W.map(w=>[G.show(w),w]));
  for(const c of q.ch){const w=back.get(c.s);c.s=G.showOut(w)}
  if(new Set(q.ch.map(c=>c.s)).size<5)return null;
  return{cat:'list',stem:G.outStem,ch:q.ch};
}
function qSize(G){
  if(G.mode==='ex')return null;const sz=[...new Set(G.S.map(i=>G.pc(G.W[i])))].sort((a,b)=>a-b),hi=rng()<.5,ans=hi?sz[sz.length-1]:sz[0];
  let lo=Math.max(1,ans-ri(4));if(lo+4>G.n)lo=Math.max(1,G.n-4);const vals=range(5).map(i=>lo+i).filter(v=>v<=G.n);if(vals.length<5)return null;
  return{cat:'complete',stem:`What is the ${hi?'maximum':'minimum'} number of ${G.th.up} that could be ${G.v}?`,ch:vals.map(v=>({s:cap(NUM[v]),ok:v===ans?1:0,
    why:v===ans?`${cap(NUM[v])} works, for example: ${exWhere(G,G.S,s=>G.pc(s)===v)}.`:sz.includes(v)?`${cap(NUM[v])} is possible, but ${NUM[ans]} is the ${hi?'maximum':'minimum'}.`:`No valid selection has exactly ${NUM[v]}.`}))};
}
function qGroupList(G){
  const g=ri(G.m),key=a=>range(G.n).filter(i=>a[i]===g).join(),seen=new Set(G.S.map(i=>key(G.W[i])));
  const r=G.W[pick(G.S)],sz=new Set(G.W.map(w=>key(w).split(',').filter(Boolean).length)),list=t=>t.length?t.map(G.N).join(', '):'none';
  const rt=range(G.n).filter(i=>r[i]===g),ch=[{s:list(rt),ok:1,why:`Possible, for example: ${G.show(r)}.`}],used=new Set([rt.join()]);
  for(let t=0;t<300&&ch.length<5;t++){const w=pick(G.W),c=range(G.n).filter(i=>w[i]===g),kk=c.join();if(seen.has(kk)||used.has(kk))continue;used.add(kk);
    ch.push({s:list(c),ok:0,why:culprit(G,{f:a=>key(a)===kk},null)})}
  if(ch.length<5)return null;
  return{cat:'list',stem:`Which one of the following could be a complete and accurate list of the ${G.th.up} ${G.on(g)}?`,ch:shuf(ch)};
}
function gen(G,t){
  switch(t){
    case 'list':return qList(G);
    case 'must':return qMust(G);
    case 'mustEx':return qMust(G,null,'each of the following could be false EXCEPT:');
    case 'could':return qCould(G);
    case 'couldEx':return qCould(G,null,'each of the following must be false EXCEPT:');
    case 'except':return qExcept(G,null,pick(EXC));
    case 'cond':{const c=pickCond(G);if(!c)return null;const r=ri(5);
      return r<2?qMust(G,c):r<4?qCould(G,c):qMust(G,c,'each of the following could be false EXCEPT:')}
    case 'condX':{const c=pickCond(G);return c&&qExcept(G,c,pick(EXC))}
    case 'complete':return G.npos?qComplete(G):null;
    case 'count':return G.npos?qCount(G):null;
    case 'who':return G.npos?qWho(G,true):null;
    case 'whoNot':return G.npos?qWho(G,false):null;
    case 'extreme':return G.kind==='order'?qExtreme(G):null;
    case 'prefix':return G.kind==='order'?qPrefix(G):null;
    case 'pair':return G.pairStem?qPair(G):null;
    case 'out':return G.kind==='group'?qOutList(G):null;
    case 'size':return G.kind==='group'?qSize(G):null;
    case 'glist':return G.kind==='dist'?qGroupList(G):null;
  }
}
const QPOOL={
  order:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','complete','count','extreme','prefix','who','whoNot'],
  group:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','pair','out','size','size'],
  dist:['must','must','could','could','except','except','mustEx','couldEx','cond','cond','cond','condX','pair','complete','count','who','whoNot','glist']};
const FIRST={order:['list','list','prefix'],group:['list','list','out'],dist:['list','list','glist']};
function makeQs(G){
  const plan=rng()<.65?[pick(FIRST[G.kind])]:[];
  for(const t of shuf(QPOOL[G.kind])){if(plan.length>=10)break;if(t==='cond'||!plan.includes(t))plan.push(t)}
  const Q=[];
  for(const t of plan){
    if(Q.length>=5)break;
    let q=null;for(let a=0;a<12&&!q;a++)q=gen(G,t);
    if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q);
  }
  for(const t of shuf(['must','could','except','cond','condX','cond','who','pair'])){if(Q.length>=5)break;
    let q=null;for(let a=0;a<12&&!q;a++)q=gen(G,t);if(q&&!Q.some(x=>x.stem===q.stem))Q.push(q)}
  return Q;
}

export {seedR,pick,shuf,range,andList,cap,I,NUM,buildOrder,buildGroup,buildDist,makeQs,POOLS,ORD_SC,GRP_SC,DST_SC};
