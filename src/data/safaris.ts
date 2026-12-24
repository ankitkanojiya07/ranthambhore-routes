import type { PhotoId } from "./photos";

export type Point = { title: string; text: string };

export type SafariOption = {
  kind: "private" | "shared";
  title: string;
  summary: string;
  points: string[];
  bestFor: string;
  href: string;
};

export type Safari = {
  slug: string;
  name: string;
  navLabel: string;
  seoTitle: string;
  description: string;
  kicker: string;
  heading: string;
  tagline: string;
  hero: PhotoId;
  sideImage?: PhotoId;
  art?: "jeepWatercolour" | "canterWatercolour" | "tigerCrocodileSketch";
  facts: { label: string; value: string }[];
  intro: string[];
  advantages?: { title: string; items: Point[] };
  steps?: { title: string; intro?: string; items: Point[] };
  highlights?: { title: string; items: Point[] };
  closing?: string;
  options?: SafariOption[];
};

export const safaris: Safari[] = [
  {
    slug: "jeep",
    name: "Jeep Safari",
    navLabel: "Jeep Safari",
    seoTitle: "Ranthambore Jeep Safari — Open-Top Gypsy for up to 6",
    description:
      "Explore Ranthambore National Park in an open-top Maruti Gypsy that seats up to six. Private and shared jeep safaris with expert local guides and hotel pickup.",
    kicker: "Step into the realm of the Royal Bengal Tiger",
    heading: "The Ultimate Jeep Safari Experience in Ranthambore",
    tagline:
      "Our expert guides turn your wildlife dreams into vivid reality, offering safe, immersive, and truly breathtaking adventures that you will carry with you forever.",
    hero: "jeepWithTigers",
    sideImage: "leopardAndJeep",
    art: "jeepWatercolour",
    facts: [
      { label: "Vehicle", value: "Open-top Maruti Gypsy 4×4" },
      { label: "Seats", value: "Up to 6 guests" },
      { label: "Duration", value: "About 3.5 hours" },
      { label: "Sessions", value: "Morning & afternoon" },
    ],
    intro: [
      "Are you looking for a comfortable and memorable wildlife safari in Sawai Madhopur, Ranthambore? You’re in the right place. Welcome to the Land of the Tigers!",
      "At Ranthambore Routes, we believe that a great safari is about more than just spotting wildlife — it’s about enjoying every moment of the journey through the Ranthambore forest.",
      "Our open-top Maruti Gypsy safari is one of the most popular ways to explore Ranthambore National Park. With seating for up to six people, it’s ideal for families, small groups, photographers, and wildlife enthusiasts who want a more personal experience.",
      "Unlike larger safari vehicles, the Gypsy can travel through narrow forest trails, rugged paths, and remote areas of the park. This gives you a better opportunity to experience the beauty of the jungle and catch a glimpse of the majestic Royal Bengal tiger, along with leopards, deer, sloth bears, crocodiles, and a wide variety of birds.",
      "Whether you’re visiting Ranthambore for the first time or returning for another adventure, our experienced guides and comfortable safari vehicles are here to make your journey safe, enjoyable, and unforgettable.",
    ],
    advantages: {
      title: "Jeep Safari Advantages",
      items: [
        {
          title: "Second to none",
          text: "Our Maruti 4×4 jeeps are simply the best. Because they are so small, our skilled drivers can easily drive through narrow jungle paths and rocky areas to follow animals closely.",
        },
        {
          title: "Amazing views all around",
          text: "Because our jeeps have no roof and low sides, they give you a clear view in every direction. This makes it perfect for photographers using big cameras and for guests who want to feel surrounded by the sights and sounds of the jungle.",
        },
        {
          title: "A personalised experience",
          text: "Because our jeep safari vehicle seats up to six people, it offers a quiet and focused trip. Small group size allows our expert naturalist to talk directly to you and answer any questions about the forests and animals of Ranthambore.",
        },
        {
          title: "Fast and ready to move",
          text: "When a warning call is made by a monkey or a deer to signal that a tiger is nearby, the jeep can be quickly and safely moved by our drivers so you can get the best possible view.",
        },
      ],
    },
    steps: {
      title: "Why choose a jeep safari?",
      intro:
        "We take care of all the moving parts behind the scenes so you can completely lose yourself in the rhythm of the wild. Here is exactly how your day in Ranthambore plays out.",
      items: [
        {
          title: "Hotel or resort pickup",
          text: "Your day starts either in the quiet hours just before dawn or in the mid-afternoon. Our rugged, open-top 4×4 jeep rolls right up to your resort or hotel in Sawai Madhopur, saving you any early morning logistical headaches.",
        },
        {
          title: "Entering the wild",
          text: "To protect the habitat and keep vehicle numbers in check, the forest department uses an automated system to divide Ranthambore into 10 distinct ecological zones. The moment we clear the park gates, the transition is sudden — the noise of rural Rajasthan vanishes, replaced instantly by the deep quiet of the jungle.",
        },
        {
          title: "The thrill of the chase",
          text: "This is a true wilderness, not a curated drive-through park. Tracking wildlife here is a fine art. Your local guide and driver function as an experienced team, tuning into what insiders call the “jungle telegraph.” They aren’t just driving; they are scanning the dirt for fresh pugmarks, pausing to listen for the sharp alarm calls of deer or langur monkeys, and using years of deep regional knowledge to figure out where a predator might step out next.",
        },
        {
          title: "A rich, living ecosystem",
          text: "Everyone hopes for a glimpse of the Royal Bengal Tiger, but Ranthambore’s magic lies in its variety. As we explore, keep your eyes peeled for hidden leopards, sloth bears foraging in the brush, marsh crocodiles sunning themselves by the water, and an incredible array of native birds filling the canopy.",
        },
        {
          title: "Heading home",
          text: "After roughly three and a half hours of tracking and exploring, we’ll head back out of the gates and drop you safely back at your hotel — giving you plenty of time to look through your photos and process the day’s adventures.",
        },
      ],
    },
    options: [
      {
        kind: "private",
        title: "Private Jeep Safari",
        summary: "Enjoy Ranthambore at your own pace with a dedicated jeep reserved exclusively for your group.",
        points: [
          "Entire jeep reserved for you",
          "Ideal for families and couples",
          "Greater privacy and comfort",
          "Flexible experience with your group",
          "Best choice for photographers",
          "No sharing with unknown guests",
        ],
        bestFor: "Families, couples, wildlife photographers & premium travellers",
        href: "/safaris/jeep/private",
      },
      {
        kind: "shared",
        title: "Shared Jeep Safari",
        summary: "An economical way to experience Ranthambore while sharing the jeep with fellow wildlife enthusiasts.",
        points: [
          "Budget-friendly option",
          "Share costs with other travellers",
          "Meet fellow wildlife lovers",
          "Same forest zones and guide",
          "Great for solo travellers",
        ],
        bestFor: "Solo travellers, backpackers & budget-conscious visitors",
        href: "/safaris/jeep/shared",
      },
    ],
  },
  {
    slug: "canter",
    name: "Canter Safari",
    navLabel: "Canter Safari",
    seoTitle: "Ranthambore Canter Safari — Elevated Open-Sided Safari",
    description:
      "A Ranthambore canter safari gives groups and families elevated, open-sided views of the park. Canters are always shared with other guests — arranged by Ranthambore Routes.",
    kicker: "Unmatched Safari Experience",
    heading: "The Ultimate Canter Safari Experience in Ranthambore",
    tagline:
      "Our expert guides turn your wildlife dreams into vivid reality, offering safe, immersive, and truly breathtaking adventures that you will carry with you forever.",
    hero: "tigerLakeGrass",
    sideImage: "canterWithTiger",
    art: "canterWatercolour",
    facts: [
      { label: "Vehicle", value: "Open-sided canter" },
      { label: "Seating", value: "Elevated, always shared" },
      { label: "Duration", value: "About 3–3.5 hours" },
      { label: "Sessions", value: "Morning & afternoon" },
    ],
    intro: [
      "A Canter Safari in Ranthambore is a popular way to explore the wilderness of Ranthambore National Park in an open-sided safari vehicle designed to accommodate multiple visitors. The elevated seating provides a broad view of the park’s forests, lakes, grasslands, and diverse wildlife.",
      "At Ranthambore Routes, we help travellers arrange their Ranthambore Canter Safari, offering an exciting opportunity to explore the natural beauty of the park and search for the famous Bengal tiger in its natural habitat.",
      "Canter safaris are always shared: you book seats and travel with other wildlife lovers, which makes the canter a practical, budget-friendly choice for solo travellers, couples and groups. If you would like a vehicle to yourselves, choose a private jeep safari.",
    ],
    advantages: {
      title: "Canter Safari Advantages",
      items: [
        {
          title: "Spacious & comfortable",
          text: "The canter offers generous seating space, making it a comfortable option for exploring Ranthambore National Park while enjoying the open-air safari experience.",
        },
        {
          title: "Wide wildlife views",
          text: "Its elevated seating position provides a broad view of the surrounding landscape, making it easier to observe wildlife, birds, forests, and water bodies during your safari.",
        },
        {
          title: "Ideal for groups",
          text: "With its larger seating capacity, a canter is well suited for families, friends, and groups who want to experience the wilderness together.",
        },
        {
          title: "Great for wildlife photography",
          text: "The open-sided design offers clear views in different directions, giving wildlife enthusiasts and photographers excellent opportunities to observe and capture Ranthambore’s diverse wildlife.",
        },
      ],
    },
    steps: {
      title: "Why choose a canter safari?",
      items: [
        {
          title: "Convenient pickup",
          text: "Your safari begins in the morning or afternoon according to your selected safari shift. Our team coordinates your safari arrangements and guides you towards the designated entry point of Ranthambore National Park.",
        },
        {
          title: "Park entry & zone allocation",
          text: "Ranthambore is divided into designated safari zones to manage visitor movement and protect the park’s ecosystem. Your safari zone is allocated according to the forest department’s system. Once inside, you enter a landscape of forests, lakes, grasslands, and historic surroundings.",
        },
        {
          title: "Wildlife tracking",
          text: "A wildlife safari is an unpredictable experience. Your experienced guide and driver will observe animal tracks, alarm calls, movement patterns, and other signs while exploring the allocated zone. Every trail offers the possibility of encountering Ranthambore’s remarkable wildlife.",
        },
        {
          title: "Beyond the tiger",
          text: "The Bengal tiger may be Ranthambore’s biggest attraction, but the park is home to much more. You may encounter leopards, sloth bears, sambar deer, spotted deer, crocodiles, langurs, and numerous bird species during your safari.",
        },
        {
          title: "Safe return",
          text: "After approximately 3–3.5 hours of exploration, your canter safari will complete the journey and return towards the designated exit point. You can leave Ranthambore with memorable wildlife encounters and photographs of your experience.",
        },
      ],
    },
  },
  {
    slug: "chambal-boat",
    name: "Chambal Gharial Boat Safari",
    navLabel: "Chambal Boat Safari",
    seoTitle: "Chambal Gharial Boat Safari near Ranthambore",
    description:
      "A boat safari on the Chambal River in the National Chambal Sanctuary — gharials, Ganges river dolphins, red-crowned roof turtles and rich birdlife, arranged alongside your Ranthambore trip.",
    kicker: "The quieter side of Rajasthan’s wildlife",
    heading: "Chambal Gharial Safari",
    tagline:
      "A calm boat journey along the Chambal River, through rocky cliffs, sandy banks and clear waters — a completely different perspective on Rajasthan’s natural heritage.",
    hero: "lakeSunset",
    sideImage: "egret",
    art: "tigerCrocodileSketch",
    facts: [
      { label: "Setting", value: "Chambal River" },
      { label: "Sanctuary", value: "National Chambal Sanctuary" },
      { label: "Spans", value: "Rajasthan, MP & UP" },
      { label: "By", value: "Boat" },
    ],
    intro: [
      "A Chambal Gharial Safari offers a fascinating opportunity to experience the quieter side of Rajasthan’s wildlife. Conducted along the Chambal River within the National Chambal Sanctuary, the safari takes visitors through a distinctive riverine landscape of rocky cliffs, sandy banks and clear waters.",
      "The sanctuary extends across Rajasthan, Madhya Pradesh and Uttar Pradesh and protects several important aquatic species, including the endangered gharial, the critically endangered red-crowned roof turtle and the endangered Ganges river dolphin.",
    ],
    highlights: {
      title: "What you can see on the Chambal",
      items: [
        { title: "Gharial sightings", text: "The Chambal is one of the important habitats for the rare and endangered gharial, a distinctive crocodilian recognised by its long, narrow snout." },
        { title: "Ganges river dolphin", text: "With patience and favourable conditions, visitors may have the opportunity to spot the endangered Ganges river dolphin in the river." },
        { title: "Red-crowned roof turtle", text: "The sanctuary provides important habitat for the endangered red-crowned roof turtle." },
        { title: "Rich birdlife", text: "The river and its surrounding sandbanks attract a variety of resident and migratory birds, making the safari particularly interesting for birdwatchers and photographers." },
        { title: "Riverine landscape", text: "Unlike the dry forests of Ranthambore, the Chambal offers a peaceful landscape of flowing water, rocky ravines, sandy islands and open riverbanks." },
        { title: "Wildlife photography", text: "The open surroundings and natural light along the river create excellent opportunities for photographing gharials, birds and the surrounding landscape." },
        { title: "Conservation landscape", text: "The National Chambal Sanctuary is a protected area spanning parts of Rajasthan, Madhya Pradesh and Uttar Pradesh." },
      ],
    },
    closing:
      "A Chambal Gharial Safari is an excellent addition to a Ranthambore journey for travellers who want to experience more than the region’s famous tiger habitat. The calm boat journey, unusual river wildlife and dramatic landscape provide a completely different perspective on Rajasthan’s natural heritage. Ranthambore Routes can help arrange a Chambal wildlife experience as part of your Ranthambore itinerary, allowing you to combine the excitement of a tiger safari with the unique aquatic wildlife of the Chambal River.",
  },
];

export type SafariVariant = {
  parent: "jeep";
  kind: "private" | "shared";
  name: string;
  seoTitle: string;
  description: string;
  heading: string;
  hero: PhotoId;
  sideImage: PhotoId;
  intro: string[];
  benefits: { title: string; items: Point[] };
  steps?: { title: string; items: Point[] };
};

export const safariVariants: SafariVariant[] = [
  {
    parent: "jeep",
    kind: "private",
    name: "Private Jeep Safari",
    seoTitle: "Private Jeep Safari in Ranthambore",
    description:
      "A luxury private jeep safari in Ranthambore: an open-top 4×4 reserved just for your group, with greater privacy, flexibility and 360° wildlife views.",
    heading: "What Is a Luxury Private Jeep Safari in Ranthambore?",
    hero: "tigerTongueOut",
    sideImage: "leopardAndJeep",
    intro: [
      "A Private Jeep Safari in Ranthambore is a unique wildlife experience which puts you into the heart of the Ranthambore National Park in a dedicated open-top safari jeep. Unlike a shared safari, which is a group affair, a private safari is just for your group — you have the vehicle all to yourself, which means greater privacy and flexibility.",
      "At Ranthambore Routes we put together a very comfortable and well organised private jeep safari which takes you through the park’s designated safari zones — a great base from which to see the natural scenery, a great diversity of wildlife and, of course, the famous Bengal tiger in its natural setting.",
    ],
    benefits: {
      title: "Benefits of a Private Jeep Safari in Ranthambore",
      items: [
        {
          title: "Excellent manoeuvrability",
          text: "Our compact 4×4 safari jeeps are a perfect fit for Ranthambore’s forest terrain. Their small size allows our experienced drivers to navigate narrow game paths and diverse terrain with ease as we explore the park.",
        },
        {
          title: "Unobstructed wildlife views",
          text: "The safari jeep has an open-top design which gives you 360-degree visibility. As you watch the tiger, take photos of birds, or just take in the forest scenery, you will enjoy the wildness of Ranthambore without the confines of enclosed windows.",
        },
        {
          title: "Exclusive & personalised experience",
          text: "With your own private jeep at your disposal you can enjoy a more personalised safari experience. You may share the adventure with your family and friends as you interact directly with your guide, which gives you more in-depth knowledge about Ranthambore’s wildlife.",
        },
        {
          title: "Agile and responsive",
          text: "Wildlife encounters are a surprise. When we see signs of nearby animal activity, such as alarm calls, the jeep’s small size allows the driver to react at once within the set safari areas, so you get the most out of each wildlife sighting.",
        },
      ],
    },
  },
  {
    parent: "jeep",
    kind: "shared",
    name: "Shared Jeep Safari",
    seoTitle: "Shared Jeep Safari in Ranthambore",
    description:
      "A shared jeep safari in Ranthambore: an affordable open-top 4×4 safari in a small group, with the same forest zones and expert guides.",
    heading: "The Ultimate Shared Jeep Safari Experience in Ranthambore",
    hero: "jeepsAndTigers",
    sideImage: "leopardAndJeep",
    intro: [
      "A Shared Safari in Ranthambore is a wild adventure into Ranthambore National Park in an open-top 4×4 safari jeep that you share with other guests. The jeeps we use have a small group capacity, which makes for a very comfortable and affordable way to see the park’s great diversity of wildlife and landscapes.",
      "At Ranthambore Routes we put together shared jeep safaris for travellers who wish to have an authentic Ranthambore tiger safari experience, meet other wildlife enthusiasts, and at the same time keep the cost of the safari down.",
    ],
    benefits: {
      title: "Shared Jeep Safari Advantages",
      items: [
        {
          title: "Budget-friendly wildlife experience",
          text: "A shared jeep tour is a great choice for travellers who wish to see Ranthambore National Park at a lower price. In a shared jeep you get to enjoy very exciting wildlife safaris at a more affordable price.",
        },
        {
          title: "Small group safari",
          text: "Unlike larger safari vehicles, the jeeps we use have only a few passenger seats, which makes the wildlife experience very personal. You go into the forest with other travellers but still have better visibility and a more in-depth interaction with your guide.",
        },
        {
          title: "Open & unobstructed views",
          text: "The open-top safari jeep offers a great view of the forest. For wildlife spotting and photography, our guests enjoy vast landscapes stretching out before them.",
        },
        {
          title: "Meet other animal lovers",
          text: "In a shared jeep you have the chance to meet travellers from all over who also have an interest in wildlife and nature. The experience is enhanced as we all come together to see and enjoy Ranthambore’s wildlife.",
        },
      ],
    },
    steps: {
      title: "Why choose a shared jeep safari?",
      items: [
        {
          title: "Convenient pickup",
          text: "Your safari sets out in the morning or the afternoon, as per your choice of safari time. We take care of all your safari arrangements and meet you at the designated entry point of Ranthambore National Park.",
        },
        {
          title: "Park entry & zone allocation",
          text: "Ranthambore is divided into safari zones that visitors must use as per the forest department’s plan. Once you get in, you step into a setting of forests, lakes, grasslands and historical sites.",
        },
        {
          title: "Wildlife tracking",
          text: "A wildlife safari is a chance at uncertainty. Your guide and driver will note animal tracks, alarm calls, movement patterns and other signs while we explore the allocated area. Each trip brings the chance of seeing Ranthambore’s great wildlife.",
        },
        {
          title: "Beyond the tiger",
          text: "The Bengal tiger may be Ranthambore’s biggest attraction, but the park is home to much more. You may encounter leopards, sloth bears, sambar deer, spotted deer, crocodiles, langurs, and numerous bird species during your safari.",
        },
        {
          title: "Safe return",
          text: "After approximately 3–3.5 hours of exploration, your shared jeep will complete the safari and return towards the designated exit point. You can leave Ranthambore with memorable wildlife encounters and photographs of your experience.",
        },
      ],
    },
  },
];

export const getSafari = (slug: string) => safaris.find((s) => s.slug === slug);
export const getVariant = (parent: string, kind: string) =>
  safariVariants.find((v) => v.parent === parent && v.kind === kind);
