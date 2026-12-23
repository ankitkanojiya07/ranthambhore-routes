// Registry of every image on the site, with intrinsic size and alt text.
// Source originals live in /Images (not deployed); web copies are in /public/images.

export type Photo = { src: string; width: number; height: number; alt: string };

const p = (file: string, width: number, height: number, alt: string): Photo => ({
  src: `/images/photos/${file}.webp`,
  width,
  height,
  alt,
});

export const photos = {
  tigerByTrough: p("61a5141", 2400, 1465, "Tiger resting beside a forest water trough in Ranthambore"),
  tigersFighting: p("61a5588", 2400, 1463, "Two tigers fighting in a forest pool, sending up a spray of water"),
  tigersSparring: p("61a5590", 2400, 1465, "Two tigers sparring in shallow water in Ranthambore"),
  tigersRearing: p("61a5595", 2400, 1444, "Two tigers rearing up mid-fight in a splash of water"),
  tigerOnTrail: p("61a6468", 2400, 1453, "Tiger walking towards the camera along a green forest trail in Ranthambore"),
  twoTigersTrack: p("61a7064", 2400, 1470, "Two tigers walking one behind the other on a safari track"),
  twoTigersWalking: p("61a7109", 2400, 1461, "Two tigers walking along a dusty safari track in Ranthambore"),
  tigerTongueOut: p("61a7217", 2400, 1452, "Tiger walking down a sunlit forest track"),
  tigerLakeGrass: p("61a7838", 2400, 1453, "Tiger splashing along a lake edge in front of tall golden grass"),
  greenPigeon: p("ads-000001686", 2400, 1600, "Yellow-footed green pigeon on a tree trunk"),
  flameOfForest: p("ads-0000026573", 2400, 1597, "Flame of the forest trees in bloom below a rocky Ranthambore hill"),
  banyanTree: p("ads-000007281-3", 2400, 1597, "Ancient banyan tree with hanging roots beside a forest track"),
  quails: p("ads-0000100726", 2400, 1651, "Pair of quails in dry grass"),
  egret: p("ads-0000102244", 2400, 1598, "Egret wading across a lake covered in red algae"),
  chitalHerd: p("ads-0000104169", 2400, 1602, "Large herd of chital, or spotted deer, on a Ranthambore grassland"),
  tigerDrinking: p("ads-0000105215", 2400, 1600, "Tiger drinking water among rocks"),
  tigerSnarl: p("ads-0000105569", 2400, 1600, "Close-up of a snarling Bengal tiger"),
  monitorLizard: p("ads-0000107793", 2400, 1597, "Monitor lizard climbing a tree trunk"),
  tigerLakeHills: p("ads-0000111768", 2400, 1508, "Tiger walking along a lake shore with the Ranthambore hills behind"),
  kingfisher: p("ads-0000116381", 2400, 1597, "Common kingfisher perched on a branch"),
  jungleCat: p("ads-0000116766", 2400, 1597, "Jungle cat walking through dry forest"),
  spurfowl: p("ads-0000116917", 2400, 1600, "Painted spurfowl on rocky ground"),
  langurRimLight: p("ads-0000116935", 2400, 1600, "Langur silhouetted against a dark background with a glowing rim of light"),
  tigerStripes: p("ads-0000119412", 2400, 1600, "Close detail of a tiger's stripes"),
  tigerDryTrack: p("ads-0000122102", 2400, 1390, "Tiger crossing a dry forest track under a blue sky"),
  jeepWithTigers: p("ads-0000124935", 2400, 1600, "Safari jeep waiting as a tigress and cub walk past"),
  chhatriLight: p("ads-0000129916", 2400, 1600, "A beam of light over a domed chhatri at dusk"),
  leopardAndJeep: p("ads-0000130697", 1597, 2400, "Leopard crossing in front of a safari jeep in Ranthambore"),
  rockyHills: p("ads-0000131978", 2400, 1350, "Rocky cliffs and dry deciduous forest under a blue sky"),
  beeEater: p("ads-0000132201", 2400, 1600, "Bee-eater skimming the surface of a lake"),
  eagleOwl: p("ads-0000135771", 2400, 1600, "Dusky eagle owl perched on a branch"),
  chitalSilhouette: p("ads-0000135774", 2400, 1600, "Chital stag silhouetted against a dark background"),
  tigerInGrass: p("ads-0000136970", 2400, 1600, "Tiger portrait in tall grass"),
  langursAtFort: p("ads-0000137265", 2400, 1350, "Langurs silhouetted on the fort ruins against the sun"),
  fortMusician: p("ads-0000137298", 2400, 1350, "Musician playing a ravanhatha in silhouette at the fort"),
  chitalGolden: p("ads-0000137388", 2400, 1602, "Chital deer in golden morning haze"),
  spottedOwlet: p("ads-0000140020", 2400, 1600, "Spotted owlet peering out of a tree hollow"),
  tigerDryGrass: p("ads-0000142075", 2400, 1600, "Tiger walking across dry grassland"),
  jeepsAndTigers: p("ads-0000143310", 2400, 1600, "Safari jeeps watching tigers resting on a forest track"),
  tigerCubs: p("ads-0000144531", 2400, 1600, "Tiger cubs drinking from a rocky pool"),
  slothBear: p("ads-0000152108", 2400, 1600, "Sloth bear foraging in green undergrowth"),
  tigerFaceDark: p("ads-0000154095", 2400, 1600, "Close-up of a tiger's face in low light"),
  leopard: p("ads-0000164660", 2400, 1600, "Leopard watching from behind dry grass"),
  vulture: p("ads-0000167528", 2400, 1600, "Vulture standing beside an animal skull"),
  mongoose: p("ads-0000167538", 2400, 1600, "Mongoose peering out of a hollow log"),
  smallBirds: p("ads-0000168159", 2400, 1600, "Two small birds squabbling on a grass stem"),
  tigerBlueSky: p("ads-000061506", 2400, 1600, "Tiger in tall grass beneath a blue sky"),
  lakePavilion: p("ads-000061524", 2400, 1600, "Historic pavilion reflected in a still lake inside Ranthambore"),
  treeSilhouettes: p("ads-000080005", 2400, 1602, "Silhouetted trees under a dramatic sky"),
  lakeSunset: p("ads-000080177", 2400, 1602, "Sunset reflected in a Ranthambore lake"),
  storks: p("ads-000080317", 2400, 1594, "Two woolly-necked storks on a rock"),
  sambar: p("ads-000081478", 2400, 1597, "Pair of sambar deer crossing a track"),
  slothBears: p("ads-000081719", 2400, 1597, "Sloth bear and cub in dry forest"),
  tigerProfile: p("ads-000083175", 2400, 1597, "Tiger walking through dry grass, seen side-on"),
  kingfisherBranch: p("ads-000084117", 2400, 1597, "Common kingfisher on a bare branch"),
  twoTigersRest: p("ads-000085852", 2400, 1597, "Tiger walking towards the camera while another rests behind"),
  tigerUnderTree: p("ads-000096181", 2400, 1597, "Tiger crouching beneath a fallen tree trunk"),
  tigerHills: p("ads-000096208", 2400, 1600, "Tiger in grassland with the Ranthambore hills behind"),
  canterWithTiger: p("ads-000096341", 1602, 2400, "Tiger walking in front of a safari canter full of visitors"),
  tigerStalking: p("ads-000097365", 2400, 1597, "Tiger stalking through dry grass"),
  sandgrouse: p("as-00000141", 2400, 1594, "Painted sandgrouse resting on the ground"),
  tigerOnRuins: p("as-000004817", 2400, 1600, "Tiger resting on old stone ruins beside a carved pillar"),
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;

export const art = {
  fortSketch: { src: "/images/art/fort-sketch.webp", width: 376, height: 403, alt: "Pencil sketch of a Rajasthani fort" },
  tigerSketch: { src: "/images/art/tiger-sketch.webp", width: 887, height: 1774, alt: "Pencil sketch of a resting tiger" },
  jeepWatercolour: { src: "/images/art/jeep-watercolour.webp", width: 677, height: 369, alt: "Watercolour of a safari jeep with a tiger alongside" },
  canterWatercolour: { src: "/images/art/canter-watercolour.webp", width: 1566, height: 1137, alt: "Watercolour of a safari canter full of visitors watching a tiger" },
  tigerCrocodileSketch: { src: "/images/art/tiger-crocodile-sketch.webp", width: 2126, height: 740, alt: "Sketch of a tiger resting near a crocodile by the river" },
} satisfies Record<string, Photo>;

const stay = (slug: string, files: [string, number, number, string][]): Photo[] =>
  files.map(([f, w, h, alt]) => ({ src: `/images/stays/${slug}/${f}.webp`, width: w, height: h, alt }));

export const stayPhotos = {
  "ranthambore-regency": stay("ranthambore-regency", [
    ["4", 1024, 683, "Swimming pool and sun loungers at Ranthambore Regency"],
    ["1", 960, 768, "Entrance lobby of Ranthambore Regency"],
    ["5", 1024, 683, "Guest room at Ranthambore Regency"],
    ["10", 1024, 683, "Lounge at Ranthambore Regency"],
    ["3", 1024, 683, "Double-height lounge with wooden floors at Ranthambore Regency"],
    ["2", 1024, 422, "Twin room with garden view at Ranthambore Regency"],
    ["6", 1024, 420, "Reception lounge at Ranthambore Regency"],
    ["7", 1024, 817, "Buffet restaurant at Ranthambore Regency"],
    ["9", 1024, 683, "Dining hall at Ranthambore Regency"],
    ["8", 1024, 683, "Bathroom at Ranthambore Regency"],
  ]),
  "heritage-haveli": stay("heritage-haveli", [
    ["2", 1600, 1059, "Heritage Haveli lit up at dusk among the trees"],
    ["1", 1600, 1200, "Aerial view of Heritage Haveli and its pool"],
    ["3", 1600, 889, "Arched inner courtyard at Heritage Haveli"],
    ["4", 1600, 1023, "Cottages and lawn at Heritage Haveli at sunset"],
    ["5", 1600, 1000, "Guest room with a tiger mural at Heritage Haveli"],
    ["6", 1600, 1066, "Restaurant at Heritage Haveli"],
    ["7", 1600, 900, "Gardens at Heritage Haveli in the evening"],
    ["8", 1600, 1068, "Heritage-style bedroom at Heritage Haveli"],
  ]),
  "bagh-palace": stay("bagh-palace", [
    ["3", 1448, 1086, "Aerial view of Bagh Palace with its pools and gardens"],
    ["2", 2400, 1599, "Poolside lounge at Bagh Palace at dusk"],
    ["1", 1700, 1133, "Suite with a wooden ceiling at Bagh Palace"],
    ["4", 1700, 1133, "Balcony with a swing chair overlooking the hills at Bagh Palace"],
    ["5", 2400, 1600, "Rajasthani folk dance performance at Bagh Palace"],
    ["6", 1700, 1133, "Lawn and courtyard at Bagh Palace in the evening"],
    ["7", 1700, 1133, "Chequered marble corridor at Bagh Palace"],
  ]),
  "aangan-resort": stay("aangan-resort", [
    ["3", 1400, 933, "Swimming pool at Aangan Resort at sunset"],
    ["1", 1400, 934, "Entrance gateway to Aangan Resort"],
    ["2", 1400, 934, "Luxury tent interior at Aangan Resort"],
    ["4", 1400, 934, "Luxury tent bedroom at Aangan Resort"],
    ["6", 1400, 933, "Sun loungers beside the pool at Aangan Resort"],
    ["7", 1400, 788, "Pool and gardens at Aangan Resort"],
    ["8", 1400, 933, "Poolside pavilions at Aangan Resort"],
    ["9", 1400, 933, "Garden pathway at Aangan Resort"],
    ["5", 1400, 933, "Marble bathroom at Aangan Resort"],
  ]),
} satisfies Record<string, Photo[]>;

/** Photos shown in the main gallery, in display order. */
export const galleryOrder: PhotoId[] = [
  "tigerOnTrail", "tigersFighting", "leopard", "tigerCubs", "kingfisher", "jeepWithTigers",
  "slothBears", "tigerOnRuins", "chitalGolden", "tigerLakeHills", "spottedOwlet", "tigersRearing",
  "lakePavilion", "tigerSnarl", "eagleOwl", "canterWithTiger", "twoTigersWalking", "sambar",
  "tigerLakeGrass", "langursAtFort", "beeEater", "tigerProfile", "leopardAndJeep", "flameOfForest",
  "slothBear", "tigerTongueOut", "storks", "tigerInGrass", "chitalHerd", "fortMusician",
  "tigerDrinking", "vulture", "tigerHills", "greenPigeon", "jeepsAndTigers", "monitorLizard",
  "tigerFaceDark", "lakeSunset", "twoTigersTrack", "mongoose", "tigerStalking", "spurfowl",
  "tigerUnderTree", "banyanTree", "tigerBlueSky", "kingfisherBranch", "tigersSparring", "egret",
  "tigerDryTrack", "chhatriLight", "tigerByTrough", "sandgrouse", "twoTigersRest", "jungleCat",
  "tigerDryGrass", "rockyHills", "smallBirds", "langurRimLight", "tigerStripes", "quails",
  "chitalSilhouette", "treeSilhouettes",
];
