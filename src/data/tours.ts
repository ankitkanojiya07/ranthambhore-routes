import type { PhotoId } from "./photos";

export type ItineraryDay = {
  day: number;
  place: string;
  title: string;
  subtitle?: string;
  items: string[];
  /** Optional second stop on the same day (the day-trip and train itineraries move between places). */
  stops?: { place: string; title: string; subtitle?: string; items: string[] }[];
};

export type Tour = {
  slug: string;
  name: string;
  route: string;
  duration: string;
  cardImage: PhotoId;
  hero: PhotoId;
  gallery: PhotoId[];
  seoTitle: string;
  description: string;
  summary: string;
  itinerary: ItineraryDay[];
  tips: { title?: string; text: string }[];
  /**
   * Highlights / inclusions from the live site. On the old site all four tours showed the
   * Golden Triangle's list, so only that tour carries one here. Add the right lists for the
   * other tours before showing them.
   */
  details?: {
    highlights: string[];
    bring: string[];
    notAllowed: string[];
    included: string[];
    excluded: string[];
  };
};

const commonTips = {
  bestTime: {
    title: "Best Time to Visit",
    text: "Plan your trip between October and April for pleasant weather and better wildlife sightings. Some safari zones remain closed during the monsoon season (July to September).",
  },
  bookEarly: {
    title: "Book Safaris Early",
    text: "Ranthambore safari permits are limited and issued by the Forest Department. Book your safari in advance to secure your preferred time slot and safari zone.",
  },
  essentials: {
    title: "Carry the Essentials",
    text: "Bring a valid photo ID, wear comfortable clothing in neutral colours, and carry sunglasses, a hat, sunscreen, and a camera for the best safari experience.",
  },
};

export const tours: Tour[] = [
  {
    slug: "golden-triangle-with-ranthambore",
    name: "Golden Triangle Tour with Ranthambore",
    route: "Delhi · Agra · Ranthambore · Jaipur",
    duration: "8 Days",
    cardImage: "tigerOnRuins",
    hero: "tigerOnRuins",
    gallery: ["tigerLakeHills", "jeepWithTigers", "langursAtFort"],
    seoTitle: "Golden Triangle Tour with Ranthambore — 8-Day Itinerary",
    description:
      "Delhi, Agra, Ranthambore and Jaipur in eight days: the Taj Mahal at sunrise, Fatehpur Sikri, two tiger safaris in Ranthambore National Park and the forts of Jaipur.",
    summary:
      "India’s classic Golden Triangle of Delhi, Agra and Jaipur, with two days in Ranthambore National Park in the middle for tiger safaris.",
    itinerary: [
      {
        day: 1,
        place: "Delhi",
        title: "You’ve Arrived",
        items: ["Airport meet & greet", "Arrival airport transfer by private car", "Check into the hotel to shake off any jet lag"],
      },
      {
        day: 2,
        place: "Delhi",
        title: "Old & New Delhi Sightseeing",
        subtitle: "Places to visit",
        items: [
          "India Gate",
          "Red Fort",
          "Jama Masjid & Chandni Chowk",
          "Humayun’s Tomb",
          "Qutub Minar",
          "Lotus Temple",
          "Drive past Parliament House and Rashtrapati Bhavan",
        ],
      },
      {
        day: 3,
        place: "Agra",
        title: "Delhi to Agra (Mughal Heritage)",
        items: [
          "Take a morning drive to Agra (approx. 4 hours via the Yamuna Expressway).",
          "Tour the massive red sandstone walls of Agra Fort, a UNESCO World Heritage site.",
          "Catch your first glimpse of the Taj Mahal at sunset from across the river at Mehtab Bagh.",
        ],
      },
      {
        day: 4,
        place: "Ranthambore",
        title: "Agra to Ranthambore via Fatehpur Sikri",
        items: [
          "Rise early to witness the Taj Mahal at sunrise, dodging the heaviest crowds and catching the best light.",
          "Return to your hotel for breakfast, then drive 6 hours toward Ranthambore National Park.",
          "Stop en route at Fatehpur Sikri, the beautifully preserved, abandoned 16th-century Mughal capital.",
          "Arrive in Ranthambore, check into your jungle resort, and enjoy a relaxed dinner.",
        ],
      },
      {
        day: 5,
        place: "Ranthambore",
        title: "Safaris in Ranthambore National Park",
        items: [
          "Board an early morning open-top Gypsy or Canter vehicle to track Royal Bengal Tigers in Ranthambore National Park.",
          "Look for leopards, sloth bears, striped hyenas, crocodiles, and vast bird species.",
          "Take a midday break at the resort to beat the heat, then head back out for a second afternoon safari.",
        ],
      },
      {
        day: 6,
        place: "Jaipur",
        title: "Ranthambore to Jaipur (The Pink City)",
        items: [
          "Morning: Enjoy a slow breakfast or take a quick hike up to the ancient Ranthambore Fort overlooking the park.",
          "Afternoon: Check out and take a 4-hour drive to Jaipur, the vibrant capital of Rajasthan.",
          "Evening: Stroll through the local bazaars to shop for traditional textiles, blue pottery, and silver jewellery.",
        ],
      },
      {
        day: 7,
        place: "Jaipur",
        title: "Royal Heritage Tour of Jaipur",
        items: [
          "Morning: Start early at the hillside Amber Fort to marvel at the glittering mirror-work of the Sheesh Mahal. Stop by the symmetrical Panna Meena ka Kund stepwell for photos.",
          "Afternoon: Snap photos of the unique multi-windowed facade of the Hawa Mahal (Palace of Winds). Move on to explore the City Palace museum and the massive stone sundials at the Jantar Mantar observatory.",
        ],
      },
      {
        day: 8,
        place: "Delhi",
        title: "Jaipur to Delhi & Departure",
        items: [
          "Morning: Visit the elegant, white-marble Birla Mandir temple before checking out.",
          "Afternoon: Drive back to Delhi (approx. 5–6 hours). Your driver will drop you off directly at the Delhi airport or railway station for your onward journey home.",
        ],
      },
    ],
    tips: [
      {
        title: "Best Time to Visit",
        text: "Plan your trip between October and April. The core zones of Ranthambore National Park completely close during the monsoon season (July to September).",
      },
      {
        title: "Book Safaris Early",
        text: "Ranthambore safari permits are strictly regulated by the forest department. Book your slots months in advance via the official booking channel to secure the best zones (Zones 1–5 are highly recommended for tiger sightings).",
      },
      {
        title: "Train Alternative",
        text: "If you want to skip the 6-hour drive from Agra to Ranthambore, you can book an air-conditioned train from Agra to Sawai Madhopur (the railway station serving Ranthambore) to experience classic Indian rail travel.",
      },
      {
        text: "To help tailor this, let us know your travel dates, budget preferences (heritage luxury or boutique comfort), and if you are travelling with kids or seniors so we can fine-tune the pace!",
      },
    ],
    details: {
      highlights: [
        "Breathtaking sunrise at Taj Mahal",
        "Skip-the-line entry tickets included",
        "Tiger safari at Ranthambore National Park",
        "Private AC car with expert guide",
        "Hotel stay included for comfort",
      ],
      bring: ["Passport (copy accepted)", "Camera"],
      notAllowed: ["Smoking in the vehicle"],
      included: [
        "Private tour",
        "Accommodation with breakfast (if option selected)",
        "Transportation by private, air-conditioned vehicle with a driver",
        "Hotel or airport pickup and drop-off",
        "All sightseeing with private guides",
        "Battery bus ride from parking lot to Taj Mahal and vice versa",
        "Bottles of mineral water during journeys",
        "Tiger safari at Ranthambore National Park in shared Jeep or shared Canter",
      ],
      excluded: [
        "Entrance fees to monuments (approximately USD 60 per person)",
        "Tips for driver & guide",
        "Any personal expenses",
      ],
    },
  },
  {
    slug: "one-day-jungle-adventure",
    name: "One Day Ranthambore Jungle Adventure",
    route: "Jaipur · Ranthambore · Jaipur",
    duration: "1 Day",
    cardImage: "twoTigersWalking",
    hero: "twoTigersWalking",
    gallery: ["slothBears", "chitalGolden", "leopard"],
    seoTitle: "One Day Ranthambore Jungle Adventure from Jaipur",
    description:
      "A day trip from Jaipur to Ranthambore: hotel pickup, a scenic 2.5-hour drive, a 3.5-hour afternoon safari by Gypsy or Canter, and an evening drive back to Jaipur.",
    summary: "A single day from Jaipur: a scenic drive to Ranthambore, an afternoon jungle safari and back to Jaipur by evening.",
    itinerary: [
      {
        day: 1,
        place: "Jaipur",
        title: "You’ve Arrived",
        items: ["Begin your day trip with a convenient pickup from your hotel or specified location in Jaipur."],
        stops: [
          {
            place: "Ranthambore",
            title: "Jaipur to Ranthambore",
            items: ["Enjoy a comfortable, scenic 2.5-hour drive to reach the renowned Ranthambore National Park."],
          },
          {
            place: "Ranthambore",
            title: "Afternoon Jungle Safari",
            items: [
              "Board an open-top Gypsy or Canter vehicle for a thrilling 3.5-hour afternoon safari.",
              "Keep your eyes peeled as you track Royal Bengal Tigers, leopards, sloth bears, and diverse bird species through the jungle.",
            ],
          },
          {
            place: "Jaipur",
            title: "Evening Return",
            items: ["After your wildlife adventure, relax on an evening drive back to Jaipur, where you will be dropped off to conclude your trip."],
          },
        ],
      },
    ],
    tips: [
      commonTips.bestTime,
      commonTips.bookEarly,
      commonTips.essentials,
      {
        text: "To help tailor this, let us know your preferred safari timing (morning or afternoon), pickup location in Jaipur, and group size so we can plan your perfect day trip.",
      },
    ],
  },
  {
    slug: "luxury-wellness-retreat",
    name: "Ranthambore Luxury & Wellness Retreat",
    route: "Ranthambore",
    duration: "2 Nights / 3 Days",
    cardImage: "twoTigersTrack",
    hero: "twoTigersTrack",
    gallery: ["lakePavilion", "tigerCubs", "lakeSunset"],
    seoTitle: "Ranthambore Luxury & Wellness Retreat — 2 Nights / 3 Days",
    description:
      "Three unhurried days in Ranthambore: a 5-star wildlife resort, Ayurvedic spa, an exclusive private Gypsy game drive with a naturalist, folk music and private Rajasthani dining.",
    summary:
      "A slower, more indulgent Ranthambore: a 5-star wildlife resort, spa and Ayurvedic treatments, an exclusive private game drive and private Rajasthani dining.",
    itinerary: [
      {
        day: 1,
        place: "Ranthambore",
        title: "You’ve Arrived",
        subtitle: "Premium Arrival, Spa & Exclusive Game Drive",
        items: [
          "Chauffeur Transfer & VIP Check-in: Arrive in Ranthambore and enjoy a private transfer to a 5-star luxury wildlife resort. Experience a traditional Rajasthani welcome and a seamless VIP check-in.",
          "Spa & Wellness Session: Before heading into the jungle, unwind from your journey with a rejuvenating, traditional Ayurvedic massage or a personalised spa treatment at the resort’s wellness centre.",
          "Gourmet Lunch: Savour a specially curated lunch featuring organic, farm-to-table ingredients and elevated local cuisine.",
          "Exclusive Afternoon Safari: Board a private, custom-fitted 4×4 Gypsy accompanied by an expert naturalist. Enjoy an unhurried, exclusive game drive through Ranthambore National Park, offering the best opportunities for wildlife photography without the crowds.",
          "Evening: Return to the resort for an intimate, candlelit dinner under the stars, accompanied by subtle ambient music and the tranquil sounds of nature.",
        ],
      },
      {
        day: 2,
        place: "Ranthambore",
        title: "Nature Walk, Poolside Relaxation & Fine Dining",
        items: [
          "Energising Morning Walk: Start your day with a peaceful, guided nature walk around the resort’s lush, sprawling grounds. Breathing in the fresh morning air is an excellent way to lift your energy for the day ahead.",
          "Leisurely Breakfast: Enjoy a lavish, multi-course breakfast spread at your own pace, either at the restaurant or served privately on your room’s balcony.",
          "Poolside Relaxation: Spend the middle of the day completely unwinding. Lounge by the resort’s pristine infinity pool with a good book, sunbathe on comfortable loungers, or enjoy premium refreshments by the water.",
          "Evening High Tea & Cultural Program: Gather around a serene courtyard or lakeside setting for traditional high tea, followed by an exclusive, private showcase of local Rajasthani folk music and dance.",
          "Private Dining Experience: Indulge in a bespoke dining experience, such as a private royal Rajasthani thali served at a secluded spot on the property, complete with a personal chef and butler service.",
        ],
      },
      {
        day: 3,
        place: "Ranthambore",
        title: "Morning Leisure & Departure",
        items: [
          "Breakfast & Leisure: Take advantage of a slow, relaxed morning. Enjoy one final luxurious breakfast and take some time to soak in the serene jungle atmosphere.",
          "Checkout & Premium Transfer: Gather your belongings and complete a hassle-free checkout. A private chauffeur will be ready to transfer you in comfort to your next destination or the railway station, concluding your luxurious wilderness retreat.",
        ],
      },
    ],
    tips: [commonTips.bestTime, commonTips.bookEarly, commonTips.essentials],
  },
  {
    slug: "ranthambore-train-tour",
    name: "Ranthambore Train Tour",
    route: "Delhi · Ranthambore · Delhi by train",
    duration: "2 Nights / 3 Days",
    cardImage: "twoTigersRest",
    hero: "twoTigersRest",
    gallery: ["fortMusician", "jeepsAndTigers", "tigerDrinking"],
    seoTitle: "Ranthambore Train Tour from Delhi — 2 Nights / 3 Days",
    description:
      "Take the express train from New Delhi to Sawai Madhopur for three safaris in Ranthambore National Park and a guided visit to Ranthambore Fort, then return by train.",
    summary:
      "Skip the long drive: an express train from New Delhi to Sawai Madhopur, three jungle game drives and a guided visit to Ranthambore Fort.",
    itinerary: [
      {
        day: 1,
        place: "Delhi",
        title: "You’ve Arrived",
        items: ["Depart from New Delhi via an express train to Sawai Madhopur Railway Station."],
        stops: [
          {
            place: "Ranthambore",
            title: "Ranthambore",
            items: [
              "Transfer & Check-in: Meet your driver at the station and take a short transfer to your wildlife resort in Ranthambore to check in.",
              "Lunch: Enjoy a hearty lunch at the resort and relax before your first wildlife adventure.",
              "Afternoon Jungle Game Drive: Board an open-top Gypsy or Canter for your first thrilling safari in Ranthambore National Park. Track tigers, leopards, and other diverse wildlife.",
              "Evening: Return to the resort for a relaxed dinner and your first overnight stay.",
            ],
          },
        ],
      },
      {
        day: 2,
        place: "Ranthambore",
        title: "Ranthambore",
        subtitle: "Twin Safaris & Ranthambore Fort Visit",
        items: [
          "Morning Jungle Game Drive: Head out early into the national park to catch the wildlife at its most active during the cool morning hours.",
          "Breakfast: Return to the resort for breakfast and a quick refresh.",
          "Ranthambore Fort Visit: Take a guided tour of the majestic Ranthambore Fort, a UNESCO World Heritage site. Explore the ancient ruins and take in panoramic views of the jungle below.",
          "Lunch: Return to the resort for a midday meal to recharge.",
          "Afternoon Jungle Game Drive: Embark on your third safari to explore a completely different zone of the national park for new sightings.",
          "Evening: Enjoy your final dinner and overnight stay at the resort.",
        ],
      },
      {
        day: 3,
        place: "Ranthambore",
        title: "Ranthambore to Delhi",
        items: [
          "Breakfast & Leisure: Enjoy a relaxed morning and breakfast at your resort, taking in the natural surroundings.",
          "Checkout & Transfer: Gather your belongings, check out of the resort, and transfer back to Sawai Madhopur Railway Station.",
          "Return Train Journey: Board your return express train from Sawai Madhopur back to New Delhi, concluding your wildlife tour.",
        ],
      },
    ],
    tips: [commonTips.bestTime, commonTips.bookEarly, commonTips.essentials],
  },
];

export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
