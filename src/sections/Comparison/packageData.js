import { Users, Clock, Candy, Palette, ShoppingBag, Tag } from "lucide-react";

export const packages = [
  {
    title: "Sweet Start",
    price: "$399",
    // used by the home page cards
    description: "Perfect for intimate celebrations and small gatherings.",
    icon: "/svg/C.png",
    features: [
      { icon: Users, text: "Up to 50 guests" },
      { icon: Clock, text: "Up to 3 hours" },
      { icon: Candy, text: "6 dispensers · 6 candy varieties" },
      { icon: Palette, text: "Playful color coordination" },
      { icon: ShoppingBag, text: "Single-color take-home candy bags" },
    ],
    ideal: ["Birthdays", "Baby Showers", "Small Gatherings"],
  },
  {
    title: "Signature Celebration",
    price: "$499",
    description: "Our most popular experience, curated for standard events.",
    icon: "/svg/L.png",
    popular: true,
    featured: true,
    badge: "Most Popular",
    features: [
      { icon: Users, text: "Up to 75 guests" },
      { icon: Clock, text: "Up to 3 hours" },
      { icon: Candy, text: "6 dispensers · 8 candy varieties" },
      { icon: Palette, text: "Coordinated color theme" },
      { icon: Tag, text: "Personalized event signage" },
      { icon: ShoppingBag, text: "2-color themed take-home bags" },
    ],
    ideal: ["Weddings", "Milestone Birthdays", "Graduations"],
  },
  {
    title: "Grand Experience",
    price: "$649",
    description:
      "Designed for large-scale events and high-traffic experiences.",
    icon: "/svg/S.png",
    features: [
      { icon: Users, text: "Up to 100 guests" },
      { icon: Clock, text: "Up to 4 hours" },
      { icon: Candy, text: "8 dispensers · 12 candy varieties" },
      { icon: Palette, text: "Fully customized color theme" },
      { icon: Tag, text: "Custom signage + corporate logo" },
      { icon: ShoppingBag, text: "3 custom colors branded bags" },
    ],
    ideal: ["Corporate Events", "Product Launches", "Luxury Celebrations"],
  },
];
