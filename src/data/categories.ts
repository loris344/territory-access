export interface CategoryDef {
  key: string;
  icon: string;
  label: string;
  tags: string[];
}

// The 5 macro categories that organize the catalog. Each tour gets exactly
// one category_primary + up to 2 category_secondary (both keys from here),
// plus free-form tags drawn from whichever categories it belongs to.
export const CATEGORIES: CategoryDef[] = [
  {
    key: "wildlife",
    icon: "🐾",
    label: "Wildlife",
    tags: ["Tracking", "Marine Life", "Wildlife Photography", "Big Mammals", "Birds", "Reptiles & Amphibians"],
  },
  {
    key: "earth-extreme",
    icon: "🌍",
    label: "Earth & Extreme Environments",
    tags: ["Volcanoes", "Deserts", "Mountains", "Ice & Glaciers", "Caves"],
  },
  {
    key: "natural-phenomena",
    icon: "🌌",
    label: "Natural Phenomena",
    tags: ["Auroras", "Eclipses", "Migrations", "Rare Phenomena"],
  },
  {
    key: "ecosystems-conservation",
    icon: "🌿",
    label: "Ecosystems & Conservation",
    tags: ["Forests", "Oceans", "Wetlands", "Field Science", "Conservation"],
  },
  {
    key: "human-wilderness",
    icon: "🧭",
    label: "Human & Wilderness",
    tags: ["Indigenous Knowledge", "Field Techniques", "Expedition Skills", "Immersion"],
  },
];

export function getCategory(key: string | undefined | null): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.key === key);
}
