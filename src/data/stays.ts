export type Stay = {
  slug: "ranthambore-regency" | "heritage-haveli" | "bagh-palace" | "aangan-resort";
  name: string;
  label: string;
  line: string;
  seoTitle: string;
  description: string;
  facts: { label: string; value: string }[];
  about: string[];
  /** Short facts drawn from the description, shown as an at-a-glance list. */
  highlights?: string[];
};

export const stays: Stay[] = [
  {
    slug: "ranthambore-regency",
    highlights: [
      "75 rooms, from Standard Rooms to Suites",
      "8 km from the city centre",
      "Children aged 2–5 stay free",
      "Swimming pool",
      "Check-in 2:00 PM · check-out 11:00 AM",
    ],
    name: "Ranthambore Regency",
    label: "Flagship Retreat",
    line: "The luxury of Ranthambore’s iconic safari gates.",
    seoTitle: "Ranthambore Regency — 4-Star Hotel in Ranthambore",
    description:
      "Ranthambhor Regency is a 4-star hotel in Ranthambore with 72 rooms, a pool and a generous child policy. Book your stay with Ranthambore Routes.",
    facts: [
      { label: "Category", value: "4-star hotel" },
      { label: "Rooms", value: "75" },
      { label: "Check-in", value: "2:00 PM" },
      { label: "Check-out", value: "11:00 AM" },
      { label: "Children 2–5", value: "Stay free" },
      { label: "From city centre", value: "8 km" },
    ],
    about: [
      "Nestled in the heart of Ranthambore, India, Ranthambhor Regency Hotel offers an exquisite blend of luxury, comfort, and convenience. This 4-star hotel is the perfect choice for both leisure and business travellers seeking a memorable stay in this enchanting city.",
      "Conveniently located just 8 kilometres away from the bustling city centre, Ranthambhor Regency Hotel provides a peaceful oasis amidst the vibrant surroundings. With its serene ambiance and lush greenery, guests can escape the hustle and bustle of city life while still enjoying easy access to all the attractions and landmarks that Ranthambore has to offer.",
      "With a total of 75 well-appointed rooms, Ranthambhor Regency Hotel ensures a comfortable and relaxing stay for every guest. Each room is thoughtfully designed and elegantly furnished, providing a harmonious blend of modern amenities and traditional Indian decor. Whether you choose a cosy Standard Room or indulge in the luxurious comforts of a Suite, you can expect utmost comfort and convenience throughout your stay.",
      "Check-in at Ranthambhor Regency Hotel begins at 02:00 PM, allowing you to settle in and start your vacation at your own pace. The hotel’s warm and welcoming staff will be there to assist you with any queries or requests, ensuring a seamless check-in experience. Check-out time is until 11:00 AM, giving you ample time to enjoy a leisurely breakfast or pack your bags before bidding farewell to this enchanting hotel.",
      "Families travelling with young children will be delighted to know that Ranthambhor Regency Hotel offers a generous child policy. Children between the ages of 2 to 5 can stay free of charge, making it an ideal choice for a family getaway. The hotel’s spacious and comfortable rooms provide a cosy retreat for both adults and children, ensuring a memorable and enjoyable stay for the whole family.",
      "Experience the epitome of luxury and comfort at Ranthambhor Regency Hotel. Whether you’re exploring the majestic Ranthambore National Park or simply seeking a tranquil escape, this hotel offers the perfect blend of convenience, elegance, and warm hospitality. Book your stay at Ranthambhor Regency Hotel and create unforgettable memories in the heart of Ranthambore, India.",
    ],
  },
  {
    slug: "heritage-haveli",
    highlights: [
      "4 km from the safari gates for Zones 1–5",
      "26 Heritage Deluxe Rooms, 10 Luxury Cottages and 4 Regal Suites",
      "Outdoor pool and traditional wellness centre",
      "Nightly Rajasthani folk music on the lawns",
      "Open-air multi-cuisine kitchen and fireplace lounge",
      "6 km from Sawai Madhopur station",
    ],
    name: "Heritage Haveli",
    label: "Heritage Escape",
    line: "Timeless heritage blended with modern comfort.",
    seoTitle: "Tiger Sanctuary Heritage Haveli, Ranthambore Road",
    description:
      "Tiger Sanctuary Heritage Haveli: 40 heritage rooms, cottages and suites on Ranthambore Road, 4 km from the safari gates for Zones 1–5, with a pool, wellness centre and nightly folk music.",
    facts: [
      { label: "Location", value: "Ranthambore Road" },
      { label: "Safari gates (Zones 1–5)", value: "4 km" },
      { label: "Booking centre", value: "Under 3 km" },
      { label: "Sawai Madhopur station", value: "6 km" },
      { label: "Rooms", value: "40" },
    ],
    about: [
      "Tiger Sanctuary Heritage Haveli artfully fuses authentic Rajasthani heritage charm with contemporary luxury suited for today’s sophisticated wildlife enthusiast. Ideally positioned along Ranthambore Road, the retreat delivers exceptional access to the reserve, located a mere 4 kilometres from the main safari entry points (Zones 1 through 5) and under 3 kilometres from the central wildlife booking centre — providing an effortless, time-saving departure point for early morning jungle drives.",
      "The estate encompasses 40 tastefully crafted guest units, consisting of 26 Heritage Deluxe Rooms, 10 Luxury Cottages, and 4 Regal Suites, all outfitted with complete climate control, sound-insulated interiors, high-speed Wi-Fi access, and private shaded verandas overlooking verdant central courtyards.",
      "Beyond its enviable location, the resort offers an impressive array of premium guest facilities, including a sunlit outdoor swimming pool, a traditional wellness centre, and sprawling landscaped lawns where nightly folk artists perform regional Rajasthani music. Visitors can indulge in an exquisite dining environment at the open-air multi-cuisine kitchen, offering rich regional flavours alongside global favourites, complemented by an intimate evening fireplace lounge.",
      "Supported by round-the-clock desk assistance, safari coordination, and quick access to Sawai Madhopur Station (just 6 km away), the property delivers a flawless stay engineered for an unforgettable safari adventure.",
    ],
  },
  {
    slug: "bagh-palace",
    highlights: [
      "1.3 km from the safari gates for Zones 1–5",
      "60 rooms and suites, some with private plunge pools",
      "Pool, 24-hour fitness centre and Ayurvedic spa",
      "Live folk music, dance and bonfires in the evening",
      "Multi-cuisine restaurant, lounge bar and 24/7 room service",
      "9.7 km from Sawai Madhopur Junction",
    ],
    name: "Bagh Palace",
    label: "Royal Sanctuary",
    line: "Royal elegance surrounded by pristine wilderness.",
    seoTitle: "Ranthambore Bagh Palace — Luxury Wildlife Retreat",
    description:
      "Ranthambore Bagh Palace: 60 rooms and suites with private plunge pools, 1.3 km from the gates for Zones 1–5, with an Ayurvedic spa, pool and evening folk performances.",
    facts: [
      { label: "Location", value: "Sherpur Helipad, near Khilchipur" },
      { label: "Safari gates (Zones 1–5)", value: "1.3 km" },
      { label: "Sawai Madhopur Junction", value: "9.7 km" },
      { label: "Rooms & suites", value: "60" },
      { label: "Suites", value: "Private plunge pools" },
    ],
    about: [
      "Ranthambore Bagh Palace effortlessly combines timeless architectural charm with contemporary aesthetics to deliver a high-end, luxury wildlife retreat. Situated at the Sherpur Helipad near Khilchipur, the estate boasts an unparalleled location, placed just 1.3 kilometres from the primary entry gates for Zones 1 to 5, allowing guests immediate, stress-free access to their early morning safaris.",
      "The boutique luxury property features a curated selection of 60 sophisticated accommodations, ranging from elegant 24-square-metre Deluxe Rooms to expansive 56-square-metre Suites featuring private plunge pools and private sit-out balconies with striking mountain and garden views.",
      "Beyond its premier location, the property offers world-class recreational facilities, including a serene outdoor swimming pool surrounded by lush greenery, a fully equipped 24-hour fitness centre, and an ever-evolving wellness spa specialising in traditional Ayurvedic therapies. Evenings at the palace come alive on the manicured lawns with complimentary live Rajasthani folk music, dance performances, and bonfires.",
      "Culinary excellence is anchored by the highly praised in-house multi-cuisine restaurant, serving global flavours alongside authentic local delicacies, complemented by a sophisticated lounge bar and 24/7 room service. Providing seamless transit options to Sawai Madhopur Junction (9.7 km away) and contactless check-in options, Ranthambore Bagh Palace stands out as a premium, impeccably managed sanctuary for an unforgettable jungle expedition.",
    ],
  },
  {
    slug: "aangan-resort",
    highlights: [
      "8.5 km from the safari gates for Zones 1–5",
      "Private pool villas and luxury tents",
      "Swimming pool and full-service spa",
      "Evening bonfires and garden lawns",
      "Vegetarian buffets and international dishes",
      "24-hour front desk and concierge",
    ],
    name: "Aangan Resort",
    label: "Boutique Haven",
    line: "Peaceful stays inspired by nature’s tranquillity.",
    seoTitle: "Aangan Resort Ranthambore — Pool Villas & Luxury Tents",
    description:
      "Aangan Resort Ranthambore in tranquil Kundera: premium private pool villas and luxury tents, a spa, evening bonfires and an in-house restaurant, 8.5 km from the safari gates.",
    facts: [
      { label: "Location", value: "Kundera" },
      { label: "Safari gates (Zones 1–5)", value: "8.5 km" },
      { label: "Stay types", value: "Pool villas & luxury tents" },
      { label: "Front desk", value: "24 hours" },
    ],
    about: [
      "Aangan Resort Ranthambore delivers a peaceful, nature-first sanctuary that perfectly balances rustic charm with contemporary leisure for wildlife travellers. Strategically located in the tranquil Kundera region, the property acts as an exceptional base camp, situated approximately 8.5 kilometres from the primary entry gates for Zones 1 to 5, allowing guests easy, direct access to the national park for their scheduled drives.",
      "Renowned for its unique lodging concepts, the resort features highly sought-after Premium Private Pool Villas and Luxury Tents, alongside Deluxe and Presidential rooms that come fully equipped with air conditioning, dedicated laptop workspaces, minibars, and modern en-suite bathrooms featuring rainfall showers.",
      "The estate boasts a standout selection of wellness facilities, headlined by a distinctive swimming pool with sun loungers and a full-service rejuvenation spa offering traditional body massages. Guests can relax across manicured garden lawns complete with outdoor furniture, enjoy indoor games like table tennis, and gather for vibrant evening bonfires under the starlit sky.",
      "Culinary needs are seamlessly met by the in-house multi-cuisine restaurant and snack bar, which specialises in hearty, freshly prepared vegetarian buffets and international selections, all backed by 24-hour room service. Supported by a 24-hour front desk, a dedicated concierge and secure on-site parking, Aangan Resort ensures a smooth, comfortable and private stay for every guest.",
    ],
  },
];

export const getStay = (slug: string) => stays.find((s) => s.slug === slug);
