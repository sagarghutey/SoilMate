import { PlantRecommendation } from "@/types/soil";

export const plantDatabase: PlantRecommendation[] = [
  {
    id: "leafy-greens",
    name: "Leafy Greens",
    description: "Lettuce, spinach, and kale thrive in well-drained, nutrient-rich soil",
    image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 95,
    requirements: [
      "pH 6.0-7.0",
      "Good drainage",
      "Rich in organic matter",
      "Regular watering"
    ]
  },
  {
    id: "tomatoes",
    name: "Tomatoes",
    description: "Great for well-drained, nutrient-rich soil with proper support",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 85,
    requirements: [
      "pH 6.2-6.8",
      "Deep, well-drained soil",
      "Full sun exposure",
      "Consistent moisture"
    ]
  },
  {
    id: "herbs",
    name: "Culinary Herbs",
    description: "Basil, parsley, and mint adapt well to various soil conditions",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 90,
    requirements: [
      "pH 6.0-7.5",
      "Good drainage essential",
      "Moderate fertility",
      "Avoid overwatering"
    ]
  },
  {
    id: "root-vegetables",
    name: "Root Vegetables",
    description: "Carrots, radishes, and beets need loose, deep soil",
    image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 80,
    requirements: [
      "pH 6.0-7.0",
      "Loose, deep soil",
      "No rocks or debris",
      "Consistent moisture"
    ]
  },
  {
    id: "flowers",
    name: "Annual Flowers",
    description: "Marigolds, zinnias, and sunflowers for colorful gardens",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 88,
    requirements: [
      "pH 6.0-7.5",
      "Well-drained soil",
      "Full to partial sun",
      "Regular fertilization"
    ]
  },
  {
    id: "peppers",
    name: "Pepper Plants",
    description: "Bell peppers and hot peppers for warm season growing",
    image: "https://images.unsplash.com/photo-1583663299022-4932c8f82b2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
    suitabilityScore: 82,
    requirements: [
      "pH 6.0-6.8",
      "Warm, well-drained soil",
      "Full sun exposure",
      "Consistent watering"
    ]
  }
];

export const getBadgeIcon = (badgeType: string): string => {
  const badges: Record<string, string> = {
    "soil-explorer": "🌱",
    "green-thumb": "🌿",
    "photo-pro": "📸",
    "streak-master": "🔥",
    "expert": "🏆",
    "harvest-hero": "🌾",
    "weather-watcher": "🌤️",
    "plant-parent": "🪴",
    "compost-champion": "♻️",
    "ph-master": "🧪"
  };
  return badges[badgeType] || "🏅";
};

export const getBadgeColor = (badgeType: string): string => {
  const colors: Record<string, string> = {
    "soil-explorer": "bg-green-500",
    "green-thumb": "bg-emerald-500",
    "photo-pro": "bg-blue-500",
    "streak-master": "bg-orange-500",
    "expert": "bg-purple-500",
    "harvest-hero": "bg-yellow-500",
    "weather-watcher": "bg-sky-500",
    "plant-parent": "bg-pink-500",
    "compost-champion": "bg-amber-500",
    "ph-master": "bg-indigo-500"
  };
  return colors[badgeType] || "bg-gray-500";
};
