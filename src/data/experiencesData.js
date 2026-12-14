import {
  Utensils,
  ShoppingBag,
  Palette,
  Trees,
  Music,
  HeartHandshake
} from "lucide-react";

export const experienceFilters = [
  "All",
  "Food & Cuisine",
  "Markets & Crafts",
  "Art & Wellness",
  "Nature & Outdoors",
  "Culture & Heritage"
];

export const experiencesList = [
  {
    number: "01",
    title: "Taste Authentic Mysuru Flavours",
    category: "Food & Cuisine",
    badge: "Culinary Trail",
    description:
      "Savour melt-in-the-mouth ghee Mysore Pak, crisp red-chutney Mysore Masala Dosa, and traditional banana-leaf meals served across heritage eateries.",
    highlights: [
      "Original ghee Mysore Pak at Guru Sweet Mart (Sayyaji Rao Road)",
      "Crispy Mysore Masala Dosa at Mylari or Vinayaka Mylari",
      "Traditional South Indian banana-leaf Oota in Old Agrahara"
    ],
    bestTime: "7:30 AM – 11:00 AM (Breakfast) & 4:30 PM – 7:30 PM (Evening Snacks)",
    whereToGo: "Sayyaji Rao Road, Nazarbad & Old Agrahara",
    destinationLink: "/destinations",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqisl7JGiy36sxyvj2YSrWlosEoMDtiM783wZ601l0vA&s=10",
    icon: Utensils
  },
  {
    number: "02",
    title: "Shop GI-Tagged Silk, Sandalwood & Markets",
    category: "Markets & Crafts",
    badge: "Local Shopping",
    description:
      "Wander through bustling 130-year-old market alleys filled with fragrant Mysore Mallige jasmine garlands, pure sandalwood carvings, and authentic mulberry silk sarees.",
    highlights: [
      "100% pure mulberry silk sarees at KSIC Showroom & Weaving Factory",
      "Fragrant flower garlands, kumkum & spices at Devaraja Market",
      "Certified sandalwood carvings & incense at Cauvery Handicrafts Emporium"
    ],
    bestTime: "9:30 AM – 1:00 PM & 4:30 PM – 8:00 PM",
    whereToGo: "Devaraja Market, Sayyaji Rao Road & Mananthavady Road",
    destinationLink: "/destinations/devaraja-market",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHdWrqWXX0_sRE8BxZ4Lx7EzARmgmvVB5e712I1WqNw&s=10",
    icon: ShoppingBag
  },
  {
    number: "03",
    title: "Discover Mysore Painting & Rosewood Inlay",
    category: "Art & Wellness",
    badge: "Artistic Heritage",
    description:
      "Step inside royal art galleries and artisan workshops to witness gold-foil Mysore paintings, intricate ivory-and-wood inlay craft, and centuries-old sculptures.",
    highlights: [
      "Ravi Varma & traditional gold-leaf paintings at Jaganmohan Palace",
      "Intricate rosewood inlay workshops in Mandi Mohalla & Tilak Nagar",
      "Rare wooden puppets & folk instruments at the Folklore Museum"
    ],
    bestTime: "10:00 AM – 5:30 PM",
    whereToGo: "Jaganmohan Palace & Manasagangotri Campus",
    destinationLink: "/destinations/jaganmohan-palace",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl9e-Wlnhyu1cpv1pe4WEz_-f6osUvfIFdWQfzZ4wm8g&s=10",
    icon: Palette
  },
  {
    number: "04",
    title: "Unwind at Scenic Lakes, Gardens & Hills",
    category: "Nature & Outdoors",
    badge: "Nature Escape",
    description:
      "Enjoy peaceful morning walks beside bird-filled lakes, climb the 1,000 stone steps of Chamundi Hill, and watch musical fountains dance after sunset.",
    highlights: [
      "Early morning birdwatching & boating at Karanji Lake & Kukkarahalli Lake",
      "Panoramic city sunrise views from Chamundi Hill",
      "Evening musical fountain show at Brindavan Gardens"
    ],
    bestTime: "6:00 AM – 9:00 AM (Lakes/Hills) & 6:30 PM – 8:30 PM (Gardens)",
    whereToGo: "Karanji Lake, Chamundi Hill & KRS Brindavan Gardens",
    destinationLink: "/destinations",
    image:
      "https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1707395414_d89cbb88648bfe16659e529ab03cb36b.jpg.webp",
    icon: Trees
  },
  {
    number: "05",
    title: "Experience Royal Illumination & Performing Arts",
    category: "Culture & Heritage",
    badge: "Evening Spectacle",
    description:
      "Watch nearly 100,000 golden bulbs light up Mysuru Palace on Sunday evenings, or attend classical Carnatic music and Bharatanatyam recitals.",
    highlights: [
      "Mysuru Palace Sunday & festival lighting (7:00 PM – 8:00 PM)",
      "Classical Carnatic concerts at Jaganmohan Palace Auditorium",
      "Traditional Dollu Kunitha & Kamsale folk performances during Dasara"
    ],
    bestTime: "Sundays & Public Holidays (7:00 PM – 8:00 PM)",
    whereToGo: "Mysuru Palace Courtyard & Cultural Auditoriums",
    destinationLink: "/culture",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTe2Bz1n8flRnbl4kEJtgubgG8_qSeNWr3lqWRcoXRnA&s",
    icon: Music
  },
  {
    number: "06",
    title: "Practice Ashtanga Yoga in Gokulam",
    category: "Art & Wellness",
    badge: "Mind & Body",
    description:
      "Join practitioners from over 60 countries in Mysuru’s leafy Gokulam neighbourhood—the global birthplace of modern Ashtanga Vinyasa Yoga.",
    highlights: [
      "Traditional 'Mysore-style' early morning guided self-practice shalas",
      "Ayurvedic wellness & herbal rejuvenation therapies",
      "Organic garden cafés and peaceful tree-lined avenues"
    ],
    bestTime: "6:00 AM – 10:30 AM",
    whereToGo: "Gokulam & Lakshmipuram",
    destinationLink: "/culture",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSUn0Z82GHChKEsxp8YskzaBIU0yn7ZLD3pRQF9PVshA&s=10",
    icon: HeartHandshake
  }
];

export const dayPlannerTips = [
  {
    slot: "Morning (6:30 AM – 10:30 AM)",
    title: "Lakes, Hills & Filter Coffee",
    detail:
      "Start with sunrise at Chamundi Hill or a walk around Kukkarahalli Lake, followed by hot Mysore Masala Dosa and filter coffee."
  },
  {
    slot: "Afternoon (11:00 AM – 4:30 PM)",
    title: "Palaces, Galleries & Silk Shopping",
    detail:
      "Explore Mysuru Palace and Jaganmohan Art Gallery, then browse silk sarees and sandalwood crafts along Sayyaji Rao Road."
  },
  {
    slot: "Evening (5:30 PM – 8:30 PM)",
    title: "Devaraja Market & Palace Lights",
    detail:
      "Stroll through colourful flower stalls at Devaraja Market and witness the golden Palace illumination or Brindavan Gardens fountains."
  }
];
