// ─────────────────────────────────────────────
// Shared TypeScript types for the application
// ─────────────────────────────────────────────

export type Tone = "premium" | "traditional" | "health";

export interface ProductFormData {
  productName: string;
  ingredients: string;
  weight: string;
  features: string;
  category: string;
  tone: Tone;
}

export interface GeneratedOutputs {
  premium: string;
  traditional: string;
  health: string;
}

export interface GenerationRecord {
  id: string;
  productName: string;
  ingredients: string;
  weight: string;
  features: string;
  category: string;
  tone: Tone;
  generatedOutputs: GeneratedOutputs;
  isSaved: boolean;
  charCount: number;
  createdAt: string;
}

export interface AnalyticsData {
  totalGenerations: number;
  totalSaved: number;
  topCategory: string;
  avgCharCount: number;
  recentGenerations: GenerationRecord[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type ProductCategory =
  | "Snacks & Namkeens"
  | "Pickles & Preserves"
  | "Spices & Masalas"
  | "Dry Fruits & Nuts"
  | "Sweets & Mithai"
  | "Beverages & Drinks"
  | "Cereals & Grains"
  | "Oils & Ghee"
  | "Sauces & Condiments"
  | "Health Foods"
  | "Bakery & Biscuits"
  | "Frozen Foods"
  | "Other";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Snacks & Namkeens",
  "Pickles & Preserves",
  "Spices & Masalas",
  "Dry Fruits & Nuts",
  "Sweets & Mithai",
  "Beverages & Drinks",
  "Cereals & Grains",
  "Oils & Ghee",
  "Sauces & Condiments",
  "Health Foods",
  "Bakery & Biscuits",
  "Frozen Foods",
  "Other",
];

export const TONE_CONFIG = {
  premium: {
    label: "Premium",
    emoji: "✨",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    text: "text-amber-400",
    description: "Luxury & aspirational language",
  },
  traditional: {
    label: "Traditional",
    emoji: "🌿",
    color: "from-emerald-400 to-teal-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    text: "text-emerald-400",
    description: "Heritage & authentic storytelling",
  },
  health: {
    label: "Health-Focused",
    emoji: "💪",
    color: "from-blue-400 to-cyan-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
    description: "Wellness & nutritional benefits",
  },
} as const;
