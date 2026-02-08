export type PersonalityType =
  | "bold-adventurer"
  | "sweet-enthusiast"
  | "night-owl"
  | "artisan-snob"
  | "chill-vibes"
  | "social-butterfly";

export interface Personality {
  id: PersonalityType;
  name: string;
  coffee: string;
  tagline: string;
  color: string;
  emoji: string;
}

export interface QuizOption {
  emoji: string;
  text: string;
  personality: PersonalityType;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

export const personalities: Record<PersonalityType, Personality> = {
  "bold-adventurer": {
    id: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    color: "#FF6B6B",
    emoji: "🔥",
  },
  "sweet-enthusiast": {
    id: "sweet-enthusiast",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    color: "#FFE66D",
    emoji: "🍯",
  },
  "night-owl": {
    id: "night-owl",
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Sleep is optional",
    color: "#845EC2",
    emoji: "🌙",
  },
  "artisan-snob": {
    id: "artisan-snob",
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    color: "#4ECDC4",
    emoji: "✨",
  },
  "chill-vibes": {
    id: "chill-vibes",
    name: "Chill Vibes",
    coffee: "Cold Brew",
    tagline: "Low-key is your superpower",
    color: "#74B9FF",
    emoji: "😎",
  },
  "social-butterfly": {
    id: "social-butterfly",
    name: "Social Butterfly",
    coffee: "Oat Milk Mocha",
    tagline: "Coffee is better with company",
    color: "#FD79A8",
    emoji: "🦋",
  },
};

export const questions: QuizQuestion[] = [
  {
    question: "Your ideal weekend morning looks like...",
    options: [
      {
        emoji: "🏔️",
        text: "Sunrise hike, then a strong coffee reward",
        personality: "bold-adventurer",
      },
      {
        emoji: "🛋️",
        text: "Sleeping in, pastry in hand, zero plans",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "🌙",
        text: "Up at 3am finishing a project (again)",
        personality: "night-owl",
      },
      {
        emoji: "🧺",
        text: "Farmers market, hunting for the perfect beans",
        personality: "artisan-snob",
      },
      {
        emoji: "🧘",
        text: "Hammock, podcast, nowhere to be",
        personality: "chill-vibes",
      },
      {
        emoji: "👯",
        text: "Brunch with the whole crew",
        personality: "social-butterfly",
      },
    ],
  },
  {
    question: "You're picking a restaurant. What matters most?",
    options: [
      {
        emoji: "🌶️",
        text: "Somewhere adventurous I've never tried",
        personality: "bold-adventurer",
      },
      {
        emoji: "🍰",
        text: "Great desserts and a cozy vibe",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "🌃",
        text: "Open late, no questions asked",
        personality: "night-owl",
      },
      {
        emoji: "🍷",
        text: "Locally sourced, chef-driven, no chain restaurants",
        personality: "artisan-snob",
      },
      {
        emoji: "🍕",
        text: "Chill spot, no wait, good enough is perfect",
        personality: "chill-vibes",
      },
      {
        emoji: "🥂",
        text: "Wherever the group chat decides",
        personality: "social-butterfly",
      },
    ],
  },
  {
    question: "Your friends would describe you as...",
    options: [
      {
        emoji: "🤙",
        text: "The one who's always down for anything",
        personality: "bold-adventurer",
      },
      {
        emoji: "🍪",
        text: "The one who brings snacks and good vibes",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "💡",
        text: "The one who texts at midnight with ideas",
        personality: "night-owl",
      },
      {
        emoji: "🎯",
        text: "The one with strong opinions about everything",
        personality: "artisan-snob",
      },
      {
        emoji: "😌",
        text: "The calm one who never stresses",
        personality: "chill-vibes",
      },
      {
        emoji: "🎉",
        text: "The one who plans every group hangout",
        personality: "social-butterfly",
      },
    ],
  },
  {
    question: "Pick a vacation style:",
    options: [
      {
        emoji: "🎒",
        text: "Backpacking through somewhere unknown",
        personality: "bold-adventurer",
      },
      {
        emoji: "🏖️",
        text: "Beach resort with unlimited dessert buffet",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "🏙️",
        text: "City trip — museums by day, nightlife til dawn",
        personality: "night-owl",
      },
      {
        emoji: "🍇",
        text: "Wine country, small towns, local culture",
        personality: "artisan-snob",
      },
      {
        emoji: "🏕️",
        text: "Cabin in the woods, no Wi-Fi, total peace",
        personality: "chill-vibes",
      },
      {
        emoji: "🎢",
        text: "Group trip — the more the merrier",
        personality: "social-butterfly",
      },
    ],
  },
  {
    question: "It's movie night. You're picking:",
    options: [
      {
        emoji: "💥",
        text: "Action thriller with a wild plot twist",
        personality: "bold-adventurer",
      },
      {
        emoji: "💕",
        text: "Feel-good rom-com, obviously",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "👽",
        text: "Sci-fi or horror, the weirder the better",
        personality: "night-owl",
      },
      {
        emoji: "🎬",
        text: "An indie film nobody's heard of yet",
        personality: "artisan-snob",
      },
      {
        emoji: "🎧",
        text: "Lo-fi beats and a nature documentary",
        personality: "chill-vibes",
      },
      {
        emoji: "🍿",
        text: "Whatever — it's about the watch party",
        personality: "social-butterfly",
      },
    ],
  },
  {
    question: "What's your phone wallpaper energy?",
    options: [
      {
        emoji: "🌊",
        text: "A mountain peak or ocean wave",
        personality: "bold-adventurer",
      },
      {
        emoji: "🐶",
        text: "Your pet or a sunset",
        personality: "sweet-enthusiast",
      },
      {
        emoji: "🌆",
        text: "A city skyline at night",
        personality: "night-owl",
      },
      {
        emoji: "📷",
        text: "A black and white photograph you took yourself",
        personality: "artisan-snob",
      },
      {
        emoji: "🌿",
        text: "A calming gradient or simple pattern",
        personality: "chill-vibes",
      },
      {
        emoji: "🤳",
        text: "A group selfie from your last outing",
        personality: "social-butterfly",
      },
    ],
  },
];
