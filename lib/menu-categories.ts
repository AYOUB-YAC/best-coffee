export const MENU_CATEGORY_OPTIONS = [
  { label: "Petit déjeuner", value: "petit-dejeuner" },
  { label: "Viennoiserie", value: "viennoiserie" },
  { label: "Pancake", value: "pancake" },
  { label: "Les crêpes", value: "crepes" },
  { label: "Panini", value: "panini" },
  { label: "Omlette", value: "omlette" },
  { label: "Boissons chaudes", value: "boissons-chaudes" },
  { label: "Café aromatisé", value: "cafe-aromatise" },
  { label: "Café glacé", value: "cafe-glace" },
  { label: "Les chocolats", value: "les-chocolats" },
  { label: "Thé", value: "the" },
  { label: "Boissons fraîches", value: "boissons-fraiches" },
  { label: "Jus", value: "jus" },
] as const;

export type MenuCategory = (typeof MENU_CATEGORY_OPTIONS)[number]["value"];

export type LegacyMenuCategory =
  | "hot-coffee"
  | "iced-coffee"
  | "tea"
  | "bakery";
