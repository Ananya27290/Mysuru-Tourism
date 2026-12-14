import {
  Crown,
  Palette,
  Scissors,
  Utensils,
  Flower2,
  Music,
  Sparkles,
  HeartHandshake
} from "lucide-react";

export const cultureCategories = [
  "All",
  "Festivals",
  "GI Crafts",
  "Arts & Yoga",
  "Cuisine"
];

export const dasaraHighlights = [
  {
    day: "Days 1–9",
    title: "Navaratri & Palace Illumination",
    detail:
      "Every evening from 7:00 PM to 10:00 PM, 97,000+ incandescent bulbs illuminate Mysuru Palace while classical music and dance concerts fill the palace courtyard."
  },
  {
    day: "Day 9 (Mahanavami)",
    title: "Ayudha Puja & Royal Armory Worship",
    detail:
      "Traditional worship of royal weapons, vintage carriages, and state elephants inside the palace grounds, celebrating gratitude for tools of livelihood."
  },
  {
    day: "Day 10 (Vijayadashami)",
    title: "Jamboo Savari & Torchlight Parade",
    detail:
      "The grand finale procession where the lead elephant carries the 750 kg Golden Howdah with Goddess Chamundeshwari from Mysuru Palace to Bannimantap."
  }
];

export const traditions = [
  {
    id: "mysuru-dasara",
    title: "Mysuru Dasara (Nada Habba)",
    category: "Festivals",
    badge: "400+ Year Royal Tradition",
    shortDesc:
      "Karnataka’s grand 10-day state festival celebrating the victory of Goddess Chamundeshwari over Mahishasura.",
    fullStory:
      "Started in 1610 by Raja Wadiyar I in Srirangapatna and later moved to Mysuru, Dasara transforms the entire city into a living museum of music, folk dance (Dollu Kunitha, Kamsale), wrestling matches, flower shows, and royal processions.",
    whereToExperience: "Mysuru Palace & Bannimantap Grounds",
    destinationLink: "/destinations/mysore-palace",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQszV7gwBuIn-yOFifaediBjYFT4mUv2othPx4z5fraRgXqqacpHNSwipD8&s=10",
    icon: Crown
  },
  {
    id: "mysore-silk",
    title: "Mysore Silk Sarees",
    category: "GI Crafts",
    badge: "GI Tagged Craft",
    shortDesc:
      "Woven from 100% pure mulberry silk and genuine gold zari, prized worldwide for its rich luster and buttery drape.",
    fullStory:
      "Introduced in 1912 when Maharaja Krishnaraja Wadiyar IV imported 32 looms from Switzerland, authentic Mysore Silk is produced exclusively by KSIC using pure mulberry silk and zari containing 65% silver and 0.65% gold.",
    whereToExperience: "KSIC Silk Weaving Factory, Mananthavady Road",
    destinationLink: "/destinations/ksic-silk-weaving-factory",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD7GEFJHv-sXv0pd4qs7E9aYAcllkOCXj_veAhnIBWhQ&s=10",
    icon: Scissors
  },
  {
    id: "mysore-painting",
    title: "Mysore Traditional Painting",
    category: "GI Crafts",
    badge: "GI Tagged Art",
    shortDesc:
      "Classical South Indian paintings celebrated for delicate brushwork, natural vegetable pigments, and raised gold-leaf gesso work.",
    fullStory:
      "Flourishing under Raja Wadiyar I and Maharaja Krishnaraja Wadiyar III, Mysore paintings depict Hindu deities and epics using intricate 'gesso' relief work covered in pure gold foil.",
    whereToExperience: "Jaganmohan Palace Art Gallery",
    destinationLink: "/destinations/jaganmohan-palace",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ93Wf_DHMW-b78zVhNWgC-fMyglQeQEuGbMfFGF3Aahg&s=10",
    icon: Palette
  },
  {
    id: "sandalwood-agarbatti",
    title: "Mysore Sandalwood & Agarbatti",
    category: "GI Crafts",
    badge: "GI Tagged Heritage",
    shortDesc:
      "World-renowned fragrant sandalwood carvings, pure sandalwood oil, and hand-rolled Mysore incense sticks.",
    fullStory:
      "Known globally as the 'Sandalwood City,' Mysuru’s artisans have carved intricate mythological figurines from fragrant Santalum album wood for centuries, alongside the iconic Government Sandalwood Oil Factory founded in 1916.",
    whereToExperience: "Devaraja Market & Cauvery Handicrafts Emporium",
    destinationLink: "/destinations/devaraja-market",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcKzEWYqJAMw5-sU_rWAqwUNbmatDzolFjMIOk8os4VA&s=10",
    icon: Sparkles
  },
  {
    id: "mysore-mallige",
    title: "Mysore Mallige (Jasmine)",
    category: "GI Crafts",
    badge: "GI Tagged Flora",
    shortDesc:
      "Distinctive, intensely fragrant jasmine buds cultivated around Mysuru and woven into fresh garlands every dawn.",
    fullStory:
      "Thriving in Mysuru’s unique red sandy loam soil and mild climate, Mysore Mallige is cherished for its unmatched fragrance and plays an essential role in weddings, temple rituals, and classical dance performances.",
    whereToExperience: "Devaraja Flower Market (6:00 AM – 10:00 AM)",
    destinationLink: "/destinations/devaraja-market",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyxjmpdIvYfLMYeOW0hm-4-IsbRDkWB05tHghPyB0LxA&s=10",
    icon: Flower2
  },
  {
    id: "ashtanga-yoga",
    title: "Global Capital of Ashtanga Yoga",
    category: "Arts & Yoga",
    badge: "Wellness Heritage",
    shortDesc:
      "Birthplace of modern Ashtanga Vinyasa Yoga, drawing thousands of international practitioners to Gokulam every year.",
    fullStory:
      "Rooted in the teachings of T. Krishnamacharya under royal Wadiyar patronage at Jaganmohan Palace and later popularized by Sri K. Pattabhi Jois, Mysuru’s 'Mysore-style' self-practice yoga tradition is practiced worldwide.",
    whereToExperience: "Gokulam & Lakshmipuram Yoga Shalas",
    destinationLink: "/destinations/jaganmohan-palace",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSUn0Z82GHChKEsxp8YskzaBIU0yn7ZLD3pRQF9PVshA&s=10",
    icon: HeartHandshake
  },
  {
    id: "carnatic-folk-arts",
    title: "Carnatic Music & Janapada Folk Arts",
    category: "Arts & Yoga",
    badge: "Performing Arts",
    shortDesc:
      "From royal court veena recitals to energetic Dollu Kunitha drum dances and leather shadow puppetry.",
    fullStory:
      "The Wadiyar rulers—especially Jayachamarajendra Wadiyar—were accomplished composers and patrons of Carnatic music, while rural Mysuru preserves vibrant folk traditions like Kamsale, Veeragase, and Thogalu Gombeyaata.",
    whereToExperience: "Folklore Museum & Nada Mantapa",
    destinationLink: "/destinations/folklore-museum",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmZsAMh3GKYFclvmM2PMLGcmgFI2cLWGriPJdFiXu6vg&s=10",
    icon: Music
  },
  {
    id: "mysuru-cuisine",
    title: "Royal & Street Culinary Heritage",
    category: "Cuisine",
    badge: "Iconic Flavours",
    shortDesc:
      "Birthplace of melt-in-the-mouth Mysore Pak, crisp Mysore Masala Dosa, and festive banana-leaf Oota.",
    fullStory:
      "Invented inside the Mysuru Palace kitchen by royal chef Kakasura Madappa using gram flour, pure ghee, and sugar syrup, Mysore Pak leads a culinary lineup that includes spicy red-chutney Mysore Masala Dosa, Chiroti, and Maddur Vada.",
    whereToExperience: "Guru Sweet Mart (Sayyaji Rao Rd) & Old Agrahara Eateries",
    destinationLink: "/destinations/chikka-gadiyara-dufferin-clock-tower",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY_qTfFdXc2Zaq0Z_Vi25ap5suv084fPABqwrHPzEafQ&s=10",
    icon: Utensils
  }
];

export const culinarySpecialties = [
  {
    name: "Mysore Pak",
    type: "Royal Sweet",
    origin: "Mysuru Palace Kitchen (1930s)",
    note: "Crafted from roasted besan, generous pure ghee, and sugar syrup—created accidentally when royal chef Kakasura Madappa improvised a sweet for Maharaja Krishnaraja Wadiyar IV."
  },
  {
    name: "Mysore Masala Dosa",
    type: "Iconic Breakfast",
    origin: "Old Mysuru Tiffin Rooms",
    note: "Thick-yet-crisp fermented rice crepe slathered inside with fiery red garlic-chilli chutney, stuffed with spiced potato palya, and served with coconut chutney."
  },
  {
    name: "Chiroti & Badam Milk",
    type: "Festive Delicacy",
    origin: "Traditional Mysuru Weddings",
    note: "Flaky, multi-layered deep-fried pastry dusted with powdered sugar and cardamom, served warm with saffron-infused almond milk."
  }
];
