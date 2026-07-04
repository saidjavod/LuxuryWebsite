import { Property } from "./types";
import villaShowcase1 from "./assets/images/villa_showcase_1_1783198489721.jpg";
import villaShowcase2 from "./assets/images/villa_showcase_2_1783198507953.jpg";
import villaHero from "./assets/images/villa_hero_1783198466168.jpg";
import villaFeature from "./assets/images/villa_feature_1783198523478.jpg";

export const PROPERTIES: Property[] = [
  {
    id: "cliffside-sanctuary",
    name: "The Cliffside Sanctuary",
    headline: "Exquisite Oceanfront Masterpiece",
    description: "Suspended dramatically over the crystal waters of the Amalfi Coast, this architectural achievement merges brutalist matte concrete with warm olive woods, offering unparalleled privacy and panoramic ocean vistas.",
    price: "$18,500,000",
    priceNumeric: 18500000,
    location: "Positano, Amalfi Coast",
    imageUrl: villaShowcase1,
    specs: {
      location: "Positano, Amalfi Coast",
      size: "8,450 sq ft",
      price: "$18.5M USD",
      bedrooms: "5 Suites",
      bathrooms: "6.5 Baths",
      garage: "3 Car Gallery",
      views: "180° Unobstructed Sea",
      year: "2024"
    },
    details: [
      "Custom heated salt-water infinity pool overlapping the sea line",
      "Private elevator access to a secluded rocky cove beach",
      "Fully integrated high-fidelity soundscapes and circadian smart lighting",
      "Expansive professional-grade chef's kitchen with stone countertops",
      "Master retreat occupying a private cantilevered upper wing"
    ]
  },
  {
    id: "glass-pool-haven",
    name: "The Glass Pool Haven",
    headline: "Contemporary Cantilevered Wonder",
    description: "An ultra-contemporary marvel featuring a gravity-defying, cantilevered glass-bottom pool that projects over the azure Pacific. Crafted with surgical-grade steel, architectural glass, and absolute thermal efficiency.",
    price: "$24,200,000",
    priceNumeric: 24200000,
    location: "Malibu, California",
    imageUrl: villaShowcase2,
    specs: {
      location: "Malibu, California",
      size: "11,200 sq ft",
      price: "$24.2M USD",
      bedrooms: "6 Suites",
      bathrooms: "8 Baths",
      garage: "4 Car Glass Showcase",
      views: "Panoramic Ocean & Coastline",
      year: "2025"
    },
    details: [
      "Gravity-defying, glass-bottom pool hanging over the cliffs",
      "Indoor wellness sanctuary including a sauna, steam, and cold plunge",
      "Private wine vault storing up to 1,200 bottles",
      "State-of-the-art solar array with multi-day battery storage",
      "Outdoor amphitheater and fire pit loungers at the cliff edge"
    ]
  }
];

export const HERO_IMAGE = villaHero;
export const FEATURE_IMAGE = villaFeature;

export const EXCLUSIVE_BENEFITS = [
  {
    title: "Vetted Concierge Registry",
    description: "24/7 on-call global white-glove concierge networks, private yacht charters, and localized security services tailored for high-profile residents."
  },
  {
    title: "Advanced Architectural Engineering",
    description: "Uncompromised build materials designed to withstand geological shifts, featuring marine-grade metals and high-efficiency thermal insulation."
  },
  {
    title: "Off-Grid Smart Independence",
    description: "Independent off-grid power backups, triple-purified private water filtration, and robust satellite uplink networks embedded invisibly."
  }
];
