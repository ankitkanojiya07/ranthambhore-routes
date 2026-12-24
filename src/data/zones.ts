// Safari zones, as described in content/plan/safari-zones.md — keep the two in step.

export type Zone = {
  id: string;
  /** Zone numbers this entry covers. */
  numbers: number[];
  title: string;
  group: string;
  areas: string[];
  note: string;
};

const original = "Zones 1–5 · original safari routes";

export const zones: Zone[] = [
  {
    id: "1",
    numbers: [1],
    title: "Zone 1",
    group: original,
    areas: ["Singhdwar", "Raipur", "Amreshwar", "Tuti Ka Nalla", "Sultanpur", "Gadadub", "Khariyachatha", "Pilapani"],
    note: "Forest tracks leading out from Singhdwar.",
  },
  {
    id: "2",
    numbers: [2],
    title: "Zone 2",
    group: original,
    areas: ["Jogi Mahal Gate", "Jhalra", "Kamaldhar", "Amrai", "Footabandha", "Pandudeh", "Guda", "Gandhria"],
    note: "The country beyond the Jogi Mahal Gate.",
  },
  {
    id: "3",
    numbers: [3],
    title: "Zone 3",
    group: original,
    areas: ["Padam Talao", "Rajbagh", "Mandook"],
    note: "Known for its combination of lakes, grasslands and forest landscapes.",
  },
  {
    id: "4",
    numbers: [4],
    title: "Zone 4",
    group: original,
    areas: ["Tambakhan", "Malik Talao", "Lakarda", "Berda", "Semali"],
    note: "Home to Malik Talao and the tracks around it.",
  },
  {
    id: "5",
    numbers: [5],
    title: "Zone 5",
    group: original,
    areas: ["Jokha", "Kachida", "Dhakra", "Bagdah", "Bakola", "Anatpura"],
    note: "Forest tracks through Kachida and Anatpura.",
  },
  {
    id: "6-10",
    numbers: [6, 7, 8, 9, 10],
    title: "Zones 6–10",
    group: "Zones 6–10 · additional zones",
    areas: [],
    note: "These zones extend the safari beyond the original routes, into different landscapes and wildlife habitats of the wider Ranthambore Tiger Reserve.",
  },
];

export const zoneOfNumber = (n: number) => zones.find((z) => z.numbers.includes(n))!;
