import type { PhotoId } from "./photos";

// The year in Ranthambore, in season order (the safari season opens in October).
// Facts mirror content/plan/best-time-to-visit.md — keep the two in step.

export type Season = {
  id: string;
  /** Month numbers, 0 = January. */
  months: number[];
  label: string;
  /** Abbreviated months, for narrow screens. */
  short: string;
  weather: string;
  bestFor: string;
  safaris: string;
  text: string;
  photo: PhotoId;
  /** Colour of this season's band on the calendar. */
  colour: string;
};

export const seasons: Season[] = [
  {
    id: "cool",
    months: [9, 10, 11, 0, 1],
    label: "October – February",
    short: "Oct–Feb",
    weather: "Cool & pleasant",
    bestFor: "Safaris & sightseeing",
    safaris: "Safari season",
    text: "Cool, comfortable days for safari drives, sightseeing, photography and family trips.",
    photo: "chitalGolden",
    colour: "#9aa98c",
  },
  {
    id: "dry",
    months: [2, 3, 4],
    label: "March – May",
    short: "Mar–May",
    weather: "Hot & dry",
    bestFor: "Tiger sightings",
    safaris: "Safari season",
    text: "Rising heat and less water draw the animals to the waterholes — the most sought-after months for seeing a tiger.",
    photo: "tigerDrinking",
    colour: "#c08a3e",
  },
  {
    id: "hot",
    months: [5],
    label: "June",
    short: "June",
    weather: "Very hot",
    bestFor: "Wildlife photography",
    safaris: "Safari season",
    text: "Hot and dry. Scarce water can make for excellent wildlife viewing — pack light, cool clothing and follow your guide’s lead.",
    photo: "tigerDryGrass",
    colour: "#a4552a",
  },
  {
    id: "monsoon",
    months: [6, 7, 8],
    label: "July – September",
    short: "Jul–Sep",
    weather: "Monsoon",
    bestFor: "A green, quiet forest",
    safaris: "Limited access",
    text: "Safaris can be closed or run with limited openings during the rains. Ask us what is open before you plan.",
    photo: "slothBear",
    colour: "#3f5a48",
  },
];

export const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const seasonOfMonth = (month: number) => seasons.find((s) => s.months.includes(month));
