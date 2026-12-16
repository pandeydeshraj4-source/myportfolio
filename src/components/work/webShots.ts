import brand from "@/assets/beautykart-brand.webp.asset.json";
import category from "@/assets/beautykart-category.webp.asset.json";
import home from "@/assets/beautykart-home.webp.asset.json";
import mobile from "@/assets/beautykart-mobile.webp.asset.json";

export type Shot = { src: string; width: number; height: number };

// Screenshots for each website in `webProjects` (src/lib/content.ts), keyed by slug then shot id.
export const webShots: Record<string, Record<string, Shot>> = {
  beautykart: {
    home: { src: home.url, width: 1440, height: 900 },
    brand: { src: brand.url, width: 1440, height: 900 },
    category: { src: category.url, width: 1440, height: 900 },
    mobile: { src: mobile.url, width: 640, height: 1385 },
  },
};
