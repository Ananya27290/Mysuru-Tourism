import {
  Landmark,
  Trees,
  Church,
  Utensils,
  ShoppingBag,
  PawPrint,
  Sparkles,
  Calendar,
  Compass
} from "lucide-react";

export const homeCategories = [
  { name: "Palaces", label: "Palaces & Heritage", icon: Landmark },
  { name: "Temples", label: "Temples", icon: Church },
  { name: "Gardens", label: "Nature & Gardens", icon: Trees },
  { name: "Wildlife", label: "Wildlife", icon: PawPrint },
  { name: "Malls", label: "Shopping & Markets", icon: ShoppingBag },
  { name: "Outskirts", label: "Day Trips", icon: Compass }
];

export const featuredDestinations = [
  {
    id: "mysore-palace",
    name: "Mysore Palace",
    category: "Palaces & Heritage",
    timing: "10:00 AM – 5:30 PM",
    description:
      "The iconic Indo-Saracenic royal residence of the Wadiyar dynasty, illuminated by 97,000 bulbs on Sunday evenings.",
    image:
      "https://remotetraveler.com/wp-content/uploads/2014/10/Mysore-Palace2.jpg"
  },
  {
    id: "chamundi-hills",
    name: "Chamundi Hills",
    category: "Temples & Views",
    timing: "7:30 AM – 9:00 PM",
    description:
      "Sacred hilltop shrine of Goddess Chamundeshwari offering sweeping panoramic views over the entire city.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpWHwI4-cOqlxIUjxA1G3JS-dCMLKyt1SwuMgvxBxnOg&s=10"
  },
  {
    id: "brindavan-gardens",
    name: "Brindavan Gardens",
    category: "Gardens",
    timing: "6:30 AM – 9:00 PM",
    description:
      "Symmetrical terraced gardens below the KRS Dam, famous for its evening musical and illuminated fountain show.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK9QbSJPluTbniIbxieZrowiCyvZWkESny_8bpKZxQVA&s=10"
  },
  {
    id: "st-philomenas-church",
    name: "St. Philomena's Cathedral",
    category: "Architecture",
    timing: "5:00 AM – 6:00 PM",
    description:
      "One of Asia’s tallest Neo-Gothic cathedrals, featuring twin 175-foot spires and stunning stained-glass windows.",
    image:
      "https://i0.wp.com/banjaranfoodie.com/wp-content/uploads/2025/01/947ba-philomena.jpg?fit=1200%2C799&ssl=1"
  },
  {
    id: "karanji-lake",
    name: "Karanji Lake & Aviary",
    category: "Nature & Wildlife",
    timing: "8:30 AM – 5:30 PM",
    description:
      "A serene lakeside nature park housing India’s largest walk-through aviary and a butterfly park.",
    image:
      "https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1707395414_d89cbb88648bfe16659e529ab03cb36b.jpg.webp"
  },
  {
    id: "devaraja-market",
    name: "Devaraja Market",
    category: "Local Culture",
    timing: "6:00 AM – 9:30 PM",
    description:
      "A vibrant 130-year-old heritage bazaar overflowing with Mysore Mallige jasmine, kumkum, spices, and sandalwood.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHdWrqWXX0_sRE8BxZ4Lx7EzARmgmvVB5e712I1WqNw&s=10"
  }
];

export const quickExperiences = [
  {
    icon: Utensils,
    title: "Taste Royal Flavours",
    detail: "Try authentic ghee Mysore Pak and crispy Mysore Masala Dosa.",
    link: "/experiences"
  },
  {
    icon: Sparkles,
    title: "GI-Tagged Crafts",
    detail: "Discover pure Mysore Silk sarees, sandalwood, and gold-leaf art.",
    link: "/culture"
  },
  {
    icon: Calendar,
    title: "Plan Your Visit",
    detail: "Best visited October–March, especially during grand Mysuru Dasara.",
    link: "/about"
  }
];
