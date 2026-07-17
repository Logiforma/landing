export interface ProductFeature {
  title: string;
  desc: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  prices: {
    monthly: number | null;
    quarterly: number | null;
    yearly: number | null;
  };
  unit: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  ctaLabel?: string;
  customLabel?: string;
}

export interface ProductPricing {
  intro?: string;
  plans: PricingPlan[];
  footnote?: string;
}

export interface ProductDetail {
  id: string;
  slug: string;
  eyebrow: string;
  name: string;
  formerly?: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  features: ProductFeature[];
  useCases: { title: string; desc: string }[];
  metrics?: { value: string; label: string }[];
  pricing?: ProductPricing;
  /** Hex used for per-product accents on cards/illustrations. */
  accent: string;
  /** Soft tint of the same hue, used for backgrounds. */
  accentSoft: string;
  /** Short symbolic glyph (1–3 chars) used in product mark. */
  glyph: string;
}
