// Species profiles from the live site’s “Wildlife of Ranthambore” page.

export type Species = { name: string; scientific?: string; facts: string[] };
export type WildlifeGroup = { name: string; species: Species[] };
export type WildlifeCategory = { name: string; intro: string; groups: WildlifeGroup[] };

export const wildlifeIntro =
  "Explore the incredible biodiversity of Ranthambore, home to majestic tigers, elusive leopards, vibrant birds, reptiles, and countless fascinating species that make every safari unforgettable.";

export const wildlife: WildlifeCategory[] = [
  {
    "name": "Mammals",
    "intro": "Ranthambore National Park supports one of India’s most complete large-mammal communities, anchored by the Bengal tiger at the top of the food chain. Sloth bears, leopards, and smaller cats share the forest with sizeable herds of deer and antelope, while jackals and hyenas fill the scavenger niche. This layered diversity among the animals of Ranthambore is central to the park’s reputation as one of Asia’s finest wildlife destinations.",
    "groups": [
      {
        "name": "Big Cats",
        "species": [
          {
            "name": "Bengal Tiger",
            "scientific": "Panthera tigris tigris",
            "facts": [
              "Ranthambore is one of India’s best places to observe wild Bengal tigers hunting and raising cubs in daylight.",
              "Individual tigers are identified by unique stripe patterns, and Ranthambore’s habituated tigers often move calmly past safari vehicles.",
              "As an apex predator, the tiger primarily hunts sambar and chital, keeping herbivore populations in balance across the reserve.",
              "Ranthambore is a Project Tiger reserve, and its tiger population has become a key source for reintroduction programmes elsewhere in India."
            ]
          },
          {
            "name": "Indian Leopard",
            "scientific": "Panthera pardus fusca",
            "facts": [
              "The Indian leopard is a powerful, adaptable cat that survives on the rocky fringes of Ranthambore, often overshadowed by resident tigers.",
              "Leopards favour the park’s boulder-strewn hills and cliff edges, habitats that larger tigers tend to avoid.",
              "A largely nocturnal hunter, it preys on langurs, small deer, and peafowl, dragging kills onto rocks or trees.",
              "Competition with tigers keeps Ranthambore’s leopards shy and hard to spot, making sightings a prized moment for visitors."
            ]
          },
          {
            "name": "Jungle Cat",
            "scientific": "Felis chaus",
            "facts": [
              "The jungle cat is a slender, long-legged wild cat far bigger than a domestic cat, with a short bobbed tail.",
              "It favours the grassy lake margins of Ranthambore, particularly around Padam and Rajbagh, where cover and prey are abundant.",
              "Rodents, birds, and frogs make up most of its diet, hunted using sharp hearing and a pouncing technique.",
              "Though still fairly common in Ranthambore, jungle cats are rarely seen because of their shy, largely dusk-to-dawn habits."
            ]
          },
          {
            "name": "Caracal",
            "scientific": "Caracal caracal",
            "facts": [
              "The caracal is a lithe, reddish wildcat named for the long black tufts on its ears, which aid its hearing.",
              "Ranthambore holds one of India’s most important caracal populations, confirmed through years of camera-trap monitoring by park researchers.",
              "Famous for leaping several feet into the air, the caracal can knock low-flying birds out of the sky.",
              "It is protected at the same legal level as the tiger in India, reflecting how rare and threatened the species has become."
            ]
          },
          {
            "name": "Rusty-spotted Cat",
            "scientific": "Prionailurus rubiginosus",
            "facts": [
              "One of the smallest wild cats in the world, the rusty-spotted cat is barely larger than a house cat.",
              "Its short, greyish coat is marked with rust-coloured spots that provide camouflage in dry scrub and grassland.",
              "It hunts rodents, insects, and small birds at night, relying on stealth rather than speed to secure prey.",
              "Sightings in Ranthambore are extremely rare, and camera-trap records here rank among the species’ most valuable in Rajasthan."
            ]
          }
        ]
      },
      {
        "name": "Deer & Antelope",
        "species": [
          {
            "name": "Sambar Deer",
            "scientific": "Rusa unicolor",
            "facts": [
              "The sambar is India’s largest deer species, and Ranthambore’s population is considered the preferred prey of its resident tigers.",
              "Males carry thick, three-tined antlers and often wade into Ranthambore’s lakes to feed on aquatic plants.",
              "Sambar are mainly browsers, feeding on leaves, fruit, and grasses, and give sharp alarm calls when predators approach.",
              "Padam Lake is one of the best places in Ranthambore to watch sambar feeding in open water."
            ]
          },
          {
            "name": "Chital (Spotted Deer)",
            "scientific": "Axis axis",
            "facts": [
              "Chital, or spotted deer, are recognised by their reddish coats covered in permanent white spots year-round.",
              "They live in large mixed herds across Ranthambore’s grasslands, often grazing alongside langurs for mutual predator warning.",
              "Grasses and fallen fruit form the bulk of their diet, and they are the most numerous prey species in the park.",
              "Their abundance in Ranthambore makes them a reliable indicator species for tracking predator activity nearby."
            ]
          },
          {
            "name": "Nilgai",
            "scientific": "Boselaphus tragocamelus",
            "facts": [
              "The nilgai, or blue bull, is Asia’s largest antelope, with males developing a distinctive blue-grey coat.",
              "It prefers open scrub and grassland at the drier edges of Ranthambore, often seen alone or in small groups.",
              "As a mixed grazer and browser, the nilgai can survive on coarse vegetation unsuitable for many other herbivores.",
              "Its size and speed make adult nilgai a difficult target for Ranthambore’s tigers, so calves face the greatest risk."
            ]
          },
          {
            "name": "Chinkara",
            "scientific": "Gazella bennettii",
            "facts": [
              "The chinkara, or Indian gazelle, is a small, delicate antelope built for speed across open, arid terrain.",
              "It favours Ranthambore’s driest, most open scrubland, areas that better suit its desert-adapted physiology.",
              "Chinkara can survive long periods without drinking water, obtaining much of their moisture from desert vegetation.",
              "Its preference for arid habitat means chinkara sightings are more likely on Ranthambore’s peripheral routes than near the lakes."
            ]
          }
        ]
      },
      {
        "name": "Bears & Wild Boar",
        "species": [
          {
            "name": "Sloth Bear",
            "scientific": "Melursus ursinus",
            "facts": [
              "The sloth bear has a shaggy black coat, a pale snout, and long curved claws built for digging.",
              "It is most active at dawn, dusk, and night, and mothers are often seen carrying cubs on their backs.",
              "Termites and ants form a major part of its diet, sucked up through a gap left by missing front teeth.",
              "Sloth bear sightings are frequent by Indian park standards, making Ranthambore one of the best places to see the species."
            ]
          },
          {
            "name": "Wild Boar",
            "scientific": "Sus scrofa",
            "facts": [
              "The wild boar is a stocky, bristly-coated mammal with prominent tusks used for digging and defence.",
              "It travels in family groups called sounders and roots through soil and leaf litter searching for food.",
              "An opportunistic omnivore, it eats roots, fruit, insects, and carrion, adapting its diet to whatever is seasonally available.",
              "Wild boar are common throughout Ranthambore and serve as an important prey species for the park’s tigers and leopards."
            ]
          }
        ]
      },
      {
        "name": "Primates",
        "species": [
          {
            "name": "Hanuman Langur",
            "scientific": "Semnopithecus entellus",
            "facts": [
              "The Hanuman langur is a long-limbed, silver-grey monkey with a black face, considered sacred in Hindu tradition.",
              "It lives in large troops across Ranthambore’s forests and is often seen foraging alongside sambar and chital herds.",
              "A leaf-eating primate, it also feeds on fruit and flowers, dropping food that ground-feeding deer readily scavenge.",
              "Its sharp alarm calls frequently alert safari guides in Ranthambore to the presence of a nearby tiger or leopard."
            ]
          },
          {
            "name": "Rhesus Macaque",
            "scientific": "Macaca mulatta",
            "facts": [
              "The rhesus macaque is a stocky, pinkish-faced monkey known for its intelligence and highly social troop structure.",
              "It is commonly seen around Ranthambore Fort and the park’s temples, where troops move confidently among visitors.",
              "An adaptable omnivore, it eats fruit, seeds, insects, and scraps, switching diet readily based on availability.",
              "Macaque troops in and around the fort have grown accustomed to humans, unlike the more forest-bound langurs."
            ]
          }
        ]
      },
      {
        "name": "Canines & Hyenas",
        "species": [
          {
            "name": "Golden Jackal",
            "scientific": "Canis aureus",
            "facts": [
              "The golden jackal is a slender, fox-like canid with a tawny coat that pairs for life.",
              "It moves through Ranthambore’s grasslands in pairs or small family groups, often trailing tiger and leopard kills.",
              "An opportunistic feeder, it scavenges carcasses but also actively hunts rodents, birds, and insects on its own.",
              "Jackals are frequently seen at dawn near recent kills, making them a useful sign that a predator is close by."
            ]
          },
          {
            "name": "Striped Hyena",
            "scientific": "Hyaena hyaena",
            "facts": [
              "The striped hyena is a shy, dog-sized scavenger with a coarse grey coat marked by dark vertical stripes.",
              "It is strictly nocturnal in Ranthambore, retreating to caves or dense scrub well before sunrise.",
              "Powerful jaws let it crack open bones that other scavengers cannot access, extracting marrow other species leave behind.",
              "Occasional early-morning sightings near Ranthambore’s rocky terrain make the striped hyena one of the park’s most sought-after scavengers."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "Reptiles",
    "intro": "Ranthambore’s rocky terrain, lakes, and dry forest support around 35 recorded reptile species, from basking mugger crocodiles to venomous snakes and quick-moving lizards. Though less conspicuous than the park’s mammals, the reptiles of Ranthambore play essential roles as predators, prey, and indicators of a healthy ecosystem, and patient visitors regularly encounter them sunning themselves along the lake edges and forest tracks of Ranthambore National Park.",
    "groups": [
      {
        "name": "Crocodilians",
        "species": [
          {
            "name": "Mugger Crocodile",
            "scientific": "Crocodylus palustris",
            "facts": [
              "The mugger crocodile is a broad-snouted freshwater species that can grow to around four metres in length.",
              "It favours the shallow, still waters of Ranthambore’s lakes, often seen basking motionless on muddy banks.",
              "An ambush predator, it lies submerged and lunges at fish, birds, and unwary mammals that approach the water’s edge.",
              "Ranthambore’s lakes support a healthy mugger population, making crocodile sightings almost guaranteed on any lakeside safari route."
            ]
          }
        ]
      },
      {
        "name": "Snakes",
        "species": [
          {
            "name": "Indian Rock Python",
            "scientific": "Python molurus",
            "facts": [
              "The Indian rock python is one of the largest snakes in India, capable of growing beyond four metres long.",
              "It is a powerful constrictor that favours rocky crevices and dense cover near Ranthambore’s lakes and streams.",
              "Rather than venom, it kills by constriction, subduing prey as large as deer fawns before swallowing them whole.",
              "Pythons are non-venomous and protected under Indian law, and Ranthambore’s rocky terrain provides ideal denning habitat for the species."
            ]
          },
          {
            "name": "Spectacled Cobra",
            "scientific": "Naja naja",
            "facts": [
              "The spectacled cobra is instantly recognisable by the distinctive eyeglass-shaped marking on the back of its raised hood.",
              "It shelters in rock crevices, termite mounds, and abandoned burrows across Ranthambore’s dry deciduous forest.",
              "A potent neurotoxic venom allows it to subdue rodents, frogs, and other snakes efficiently once bitten.",
              "As one of India’s “big four” venomous snakes, it is treated with particular caution by Ranthambore’s forest staff and guides."
            ]
          },
          {
            "name": "Common Krait",
            "scientific": "Bungarus caeruleus",
            "facts": [
              "The common krait is a slender, glossy black snake marked with narrow white crossbands along its body.",
              "It is almost entirely nocturnal, resting by day in rodent burrows or leaf litter within Ranthambore’s forest floor.",
              "Its venom is highly neurotoxic, and it feeds mainly on other snakes, including venomous species larger than itself.",
              "Because it is docile by day and active at night, krait encounters in Ranthambore are far less common than cobra sightings."
            ]
          },
          {
            "name": "Russell’s Viper",
            "scientific": "Daboia russelii",
            "facts": [
              "Russell’s viper is a heavy-bodied snake with a striking pattern of dark, chain-like blotches along its back.",
              "It favours open scrub and agricultural fringes around Ranthambore rather than dense forest interior.",
              "This viper feeds on rodents and delivers a painful bite through long, hinged fangs and haemotoxic venom.",
              "It is classed among India’s “big four” venomous snakes, responsible for a significant share of snakebite cases nationwide."
            ]
          },
          {
            "name": "Indian Rat Snake",
            "scientific": "Ptyas mucosa",
            "facts": [
              "The Indian rat snake is a long, fast-moving, non-venomous snake often mistaken for a cobra when alarmed.",
              "It is active by day and frequently seen crossing open ground near Ranthambore’s forest edges and villages.",
              "A skilled rodent hunter, it also preys on frogs and birds, making it valuable for controlling pest populations.",
              "Despite being harmless, it is often killed out of fear near villages bordering Ranthambore, threatening local populations."
            ]
          },
          {
            "name": "Trinket Snake",
            "scientific": undefined,
            "facts": [
              "The trinket snake is a slender, non-venomous species with a chain-like pattern of dark markings on its back.",
              "It favours rocky ground and scrub cover, often sheltering under stones within Ranthambore’s forest habitat.",
              "Rodents and small birds make up its main diet, which it subdues by constriction rather than venom.",
              "Though harmless to humans, it can vibrate its tail and strike defensively when it feels threatened."
            ]
          },
          {
            "name": "Common Sand Boa",
            "scientific": "Eryx conicus",
            "facts": [
              "The common sand boa is a short, thick-bodied snake with a blunt tail that resembles its head.",
              "It spends most of its time burrowed in loose soil and sand, emerging mainly to ambush prey.",
              "Lying just beneath the surface, it grabs rodents and lizards that pass within striking range.",
              "Its secretive, burrowing lifestyle makes the sand boa one of Ranthambore’s least frequently observed snake species."
            ]
          }
        ]
      },
      {
        "name": "Lizards",
        "species": [
          {
            "name": "Bengal Monitor",
            "scientific": "Varanus bengalensis",
            "facts": [
              "The Bengal monitor is a large, powerful lizard that can grow over a metre long, with a forked tongue.",
              "It digs deep burrows in Ranthambore’s open ground and climbs trees skilfully when threatened.",
              "An opportunistic predator, it eats insects, eggs, small mammals, and carrion using a strong sense of smell.",
              "Bengal monitors are common across Ranthambore and are frequently seen basking along forest tracks in the morning sun."
            ]
          },
          {
            "name": "Indian Chameleon",
            "scientific": "Chamaeleo zeylanicus",
            "facts": [
              "The Indian chameleon is a slow-moving, tree-dwelling lizard famous for its ability to shift skin colour.",
              "It grips branches with pincer-like feet and a prehensile tail, swaying gently to mimic leaves in the wind.",
              "A long, sticky tongue shoots out to catch insects at a distance, aided by independently rotating eyes.",
              "Field surveys have confirmed the Indian chameleon’s presence within Ranthambore’s scrub and dry deciduous forest habitat."
            ]
          },
          {
            "name": "Oriental Garden Lizard",
            "scientific": "Calotes versicolor",
            "facts": [
              "The oriental garden lizard is a common, long-tailed lizard that flushes bright orange-red around the head when breeding.",
              "It perches on shrubs, walls, and low branches throughout Ranthambore, often doing rapid push-up displays.",
              "It feeds mainly on insects, ambushing prey with a quick lunge before returning to its perch.",
              "Its adaptability to disturbed and forested habitat alike makes it one of Ranthambore’s most frequently seen reptiles."
            ]
          },
          {
            "name": "Fan-throated Lizard",
            "scientific": "Sitana ponticeriana",
            "facts": [
              "The fan-throated lizard is a small, ground-dwelling species named for the colourful dewlap males flash to attract mates.",
              "It favours open, sandy, sparsely vegetated ground at the drier margins of Ranthambore National Park.",
              "Quick and alert, it feeds on small insects and relies on speed to escape predators.",
              "Males become especially conspicuous during the breeding season, when their throat fans turn a vivid blue and orange."
            ]
          },
          {
            "name": "Common Skink",
            "scientific": "Eutropis carinata",
            "facts": [
              "The common skink is a small, smooth-scaled lizard with a glossy, keeled body built for quick movement.",
              "It forages among leaf litter and low grass across Ranthambore, rarely straying far from ground cover.",
              "Insects and small invertebrates make up its diet, which it hunts using quick, darting movements.",
              "Its small size and secretive habits mean the common skink is far more often heard rustling than actually seen."
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "Birds",
    "intro": "With over 270 recorded species, Ranthambore ranks among India’s premier birdwatching destinations, rivalling its reputation for tigers. Raptors patrol the skies above the fort, storks and herons wade through lake shallows, kingfishers flash along the water’s edge, and vividly coloured species animate the forest canopy. This exceptional variety among the birds of Ranthambore reflects the park’s mix of wetland, grassland, and dry deciduous habitats within a single reserve.",
    "groups": [
      {
        "name": "Birds of Prey",
        "species": [
          {
            "name": "Crested Serpent Eagle",
            "scientific": "Spilornis cheela",
            "facts": [
              "The crested serpent eagle is a broad-winged raptor named for its diet and the fan-like crest on its head.",
              "It perches conspicuously in tall trees across Ranthambore, scanning the ground below for movement.",
              "True to its name, it specialises in hunting snakes, along with lizards, frogs, and small mammals.",
              "Its loud, distinctive call is one of the most recognisable raptor sounds heard across Ranthambore’s forests."
            ]
          },
          {
            "name": "Changeable Hawk-Eagle",
            "scientific": "Nisaetus cirrhatus",
            "facts": [
              "The changeable hawk-eagle is a large, crested raptor with plumage that varies noticeably between individuals.",
              "It hunts from the forest canopy across Ranthambore, using dense cover to launch surprise attacks on prey.",
              "Its diet includes birds, reptiles, and small mammals, captured with powerful talons after a swift aerial strike.",
              "Sightings of this eagle perched motionless above the canopy are a highlight for birdwatchers visiting Ranthambore."
            ]
          },
          {
            "name": "Brown Fish Owl",
            "scientific": "Ketupa zeylonensis",
            "facts": [
              "The brown fish owl is a large, tufted owl with bright yellow eyes adapted for hunting near water.",
              "It roosts in dense trees along Ranthambore’s lakeshores by day, becoming active as dusk falls.",
              "Unlike most owls, it hunts fish and crustaceans, snatching prey directly from the water’s surface.",
              "Ranthambore’s lakeside forests provide ideal roosting and hunting habitat for this striking nocturnal predator."
            ]
          },
          {
            "name": "Indian Eagle-Owl",
            "scientific": "Bubo bengalensis",
            "facts": [
              "The Indian eagle-owl is a large, powerful owl with prominent ear-tufts and deep orange eyes.",
              "It favours Ranthambore’s rocky cliffs and ravines, where its mottled plumage blends into the terrain.",
              "A formidable nocturnal hunter, it takes prey as large as hares and other birds using silent flight.",
              "Its haunting call, often heard near Ranthambore Fort at dusk, is one of the park’s most atmospheric sounds."
            ]
          }
        ]
      },
      {
        "name": "Water Birds",
        "species": [
          {
            "name": "Painted Stork",
            "scientific": "Mycteria leucocephala",
            "facts": [
              "The painted stork is a tall wading bird with a curved yellow bill and pink-tinged wing feathers.",
              "It wades through Ranthambore’s shallow lake margins, sweeping its bill side to side to locate prey.",
              "Fish form the bulk of its diet, detected mainly by touch rather than sight in murky water.",
              "Painted storks often nest colonially in tall trees near Ranthambore’s lakes during the breeding season."
            ]
          },
          {
            "name": "Black-necked Stork",
            "scientific": "Ephippiorhynchus asiaticus",
            "facts": [
              "The black-necked stork is a tall, striking bird with a glossy black neck and a heavy black bill.",
              "Unlike many storks, it is usually seen alone or in pairs, wading through Ranthambore’s open wetlands.",
              "It hunts fish, frogs, and small reptiles, striking with precision using its long, powerful bill.",
              "Considered uncommon across India, sightings of this stork in Ranthambore are a notable record for birdwatchers."
            ]
          },
          {
            "name": "Grey Heron",
            "scientific": "Ardea cinerea",
            "facts": [
              "The grey heron is a tall, slender wading bird with pale grey plumage and a dagger-like bill.",
              "It stands motionless at the water’s edge across Ranthambore’s lakes, waiting patiently for prey to approach.",
              "Fish and amphibians are its primary prey, seized with a rapid, precise strike of the bill.",
              "Grey herons are among the most consistently seen water birds on Ranthambore’s lake safari routes."
            ]
          }
        ]
      },
      {
        "name": "Kingfishers",
        "species": [
          {
            "name": "White-throated Kingfisher",
            "scientific": "Halcyon smyrnensis",
            "facts": [
              "The white-throated kingfisher is a brightly coloured bird with a turquoise back and a bright red bill.",
              "It perches on wires, branches, and rocks across Ranthambore, far beyond just the park’s water bodies.",
              "Despite its name, it eats far more insects, lizards, and rodents than fish, hunted from an open perch.",
              "Its loud, laughing call is one of the most frequently heard bird sounds throughout Ranthambore."
            ]
          },
          {
            "name": "Pied Kingfisher",
            "scientific": "Ceryle rudis",
            "facts": [
              "The pied kingfisher is a black-and-white bird known for hovering in place before diving for fish.",
              "It hunts over Ranthambore’s open lake water, often hovering ten metres or more above the surface.",
              "Fish are caught in a sharp, vertical dive, gripped firmly by a heavy, dagger-shaped bill.",
              "Its distinctive hovering flight makes the pied kingfisher easy to identify on any Ranthambore lake safari."
            ]
          }
        ]
      }
    ]
  }
];
