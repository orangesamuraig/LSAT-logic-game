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
