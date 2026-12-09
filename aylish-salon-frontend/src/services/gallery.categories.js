export const CATEGORY_MAP = { All: "", Bridal: "bridal", Hair: "hair", Skin: "skin", Makeup: "makeup", Nails: "nails", General: "general", "Before / After": "before-after" };
export const CATEGORIES = Object.keys(CATEGORY_MAP);
export const categoryLabel = value => CATEGORIES.find(label => CATEGORY_MAP[label] === value) || "General";
