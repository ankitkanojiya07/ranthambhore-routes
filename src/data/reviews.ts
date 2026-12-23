import type { PhotoId } from "./photos";

export type GuestStory = { title: string; subtitle: string; body: string[]; image: PhotoId };
export type Testimonial = { name: string; role: string; country: string; quote: string };

export const reviewsIntro = {
  title: "Hear From Our Guests",
  text: "Explore the incredible biodiversity of Ranthambore, home to majestic tigers, elusive leopards, vibrant birds, reptiles, and countless fascinating species that make every safari unforgettable.",
  googleReviewsUrl: "https://maps.app.goo.gl/FxVEriteMn2Kht1w9",
};

export const guestStories: GuestStory[] = [
  {
    title: "From Denmark to the Realm of the Tiger",
    subtitle: "A journey from Denmark into the wild heart of Ranthambore.",
    image: "tigerOnTrail",
    body: [
      "Travelling all the way from Denmark, our guest embarked on five safaris in the legendary wilderness of Ranthambore National Park, immersing himself in the thrill of India’s iconic tiger country.",
      "With every safari came a new opportunity to explore the forest, experience the anticipation of the wild, and witness nature in its own time. The journey culminated in a remarkable tiger sighting — a memorable highlight that made this Ranthambore adventure truly special.",
      "At Ranthambore Routes, we believe that a great safari is about more than spotting a tiger. It is about the anticipation, the wilderness, and the unforgettable moments that stay with you long after the journey ends.",
    ],
  },
  {
    title: "When the Rains Bring the Wilderness to Life",
    subtitle: "A safari through Ranthambore’s emerald wilderness.",
    image: "banyanTree",
    body: [
      "Ranthambore reveals a captivating character during the rainy season, when the forest takes on a fresh vibrancy and the surrounding landscapes become an inviting backdrop for wildlife exploration.",
      "For Ciska, the experience was an opportunity to immerse herself in this beautiful natural setting, enjoy observing wildlife, and appreciate the many details that make a safari memorable. From the atmosphere of the rain-washed forest to the excitement of encountering wildlife in its natural habitat, her journey captures a different and equally fascinating side of Ranthambore.",
    ],
  },
  {
    title: "Andrea’s Ranthambore Experience",
    subtitle: "A memorable solo journey through the wild with heartfelt hospitality.",
    image: "lakePavilion",
    body: [
      "Dear Andrea,",
      "Thank you so much for your lovely words and for sharing your experience with us. It truly means a lot to our entire team to know that you felt comfortable, welcomed and well taken care of throughout your journey.",
      "We are especially happy to hear your kind appreciation of Amit. We believe that genuine hospitality and personal attention make every journey special, and your words remind us why we love what we do.",
      "Although the tiger remained elusive, we are glad you enjoyed the peaceful beauty and natural charm of Ranthambore.",
      "Thank you for choosing Ranthambore Routes and allowing us to be a part of your Indian adventure. We hope to welcome you again someday!",
      "Warm regards, Team Ranthambore Routes",
    ],
  },
];

// Testimonials as published on the live site's Reviews page.
export const testimonials: Testimonial[] = [
  { name: "Emily Carter", role: "Travel Blogger", country: "Australia", quote: "I loved how everything was planned without any confusion. The luxury stay, safari arrangements, and quick communication made travelling in Ranthambore effortless. I’ll definitely recommend Ranthambore Routes to my readers." },
  { name: "Amit Sharma", role: "Entrepreneur", country: "India", quote: "Excellent service from beginning to end. The itinerary was perfectly balanced, and every recommendation turned out to be worthwhile. Truly a premium experience." },
  { name: "Michael Brown", role: "Engineer", country: "United States", quote: "Planning an international trip can sometimes be stressful, but the team made the process incredibly simple. Every question was answered promptly, and the safari experience was unforgettable." },
  { name: "Neha Verma", role: "Marketing Manager", country: "India", quote: "The professionalism of the entire team stood out. Every detail, from hotel check-in to safari timing, was managed perfectly. I would happily book again." },
  { name: "Rahul Jain", role: "Chartered Accountant", country: "India", quote: "The local recommendations were extremely helpful. Everything felt personalised rather than just another travel booking." },
  { name: "Anna Müller", role: "Graphic Designer", country: "Germany", quote: "The communication before our trip was excellent. Every arrangement was confirmed in advance, which gave us complete peace of mind during our stay." },
  { name: "David Johnson", role: "Business Consultant", country: "New Zealand", quote: "Our family loved every part of the experience. The safari guide was knowledgeable, and the hotel exceeded our expectations. Everything felt carefully planned." },
  { name: "Olivia Thompson", role: "Content Creator", country: "United Kingdom", quote: "The attention to detail really impressed me. Every recommendation was thoughtful, and the overall experience felt premium from start to finish." },
  { name: "Noah Anderson", role: "Travel Enthusiast", country: "United States", quote: "Authentic hospitality, professional planning, and an experience that perfectly captured the beauty of Ranthambore. I look forward to visiting again in the future." },
  { name: "Lucas Garcia", role: "Software Developer", country: "Spain", quote: "I returned with some incredible wildlife photographs thanks to their expert recommendations." },
  { name: "Emma Williams", role: "HR Manager", country: "Ireland", quote: "Ranthambore Routes made our first wildlife trip in India incredibly enjoyable. Their local expertise made all the difference." },
  { name: "Abhishek Verma", role: "Sales Manager", country: "India", quote: "A wonderful experience from start to finish. Smooth booking, comfortable accommodation, and an unforgettable tiger safari. Thank you, Ranthambore Routes!" },
  { name: "Kavya Reddy", role: "Graphic Designer", country: "India", quote: "The team’s recommendations were genuine and perfectly suited to our travel plans. We’ll definitely recommend Ranthambore Routes to our friends." },
  { name: "Priya Kapoor", role: "Interior Designer", country: "India", quote: "Smooth booking, beautiful stay, and exceptional hospitality. Everything was exactly as promised." },
  { name: "Yash Patel", role: "Entrepreneur", country: "India", quote: "Great service, honest guidance, and excellent value for money. We couldn’t have asked for a better safari experience." },
];
