export type FoodCategoryId =
  | 'rice'
  | 'curries-bold'
  | 'accompaniments'
  | 'street-food'
  | 'desserts'
  | 'short-eats';

export type AnimationChapterId =
  | 'chapter-1-rice'
  | 'chapter-2-curries'
  | 'chapter-3-accompaniments'
  | 'chapter-4-street-food'
  | 'chapter-5-desserts'
  | 'short-eats-showcase';

export type DietaryTag =
  | 'Vegetarian'
  | 'Vegan'
  | 'Gluten-Free'
  | 'Dairy-Free'
  | 'Nut-Free'
  | 'Contains Seafood'
  | 'Contains Fish'
  | 'Contains Egg'
  | 'Contains Gluten'
  | 'Contains Dairy'
  | 'Contains Nuts'
  | 'Contains Pork'
  | 'Mild'
  | 'Medium'
  | 'Rich & Aromatic';

export interface FoodItem {
  id: string;
  name: string;
  altName?: string;
  description: string;
  category: FoodCategoryId;
  mainIngredients: string[];
  dietaryTags: DietaryTag[];
  allergenNotes: string;
  available: boolean;
  featured: boolean;
  imagePath: string;
  transparentImagePath: string;
  cutOpenImagePath?: string;
  animationChapter: AnimationChapterId;
  promptRef: string;
  packages: string[];
}

export interface FoodChapterMeta {
  id: AnimationChapterId;
  category: FoodCategoryId;
  chapterNumber: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  featuredItemIds: string[];
}

export interface CateringPackage {
  id: string;
  name: string;
  tagline: string;
  description: string;
  idealFor: string[];
  includedHighlights: string[];
  suggestedItemIds: string[];
  dietaryNote: string;
  ctaLabel: string;
  imagePath: string;
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Bookings & Coverage' | 'Menus & Customisation' | 'Dietary & Allergens' | 'Service & Quotes';
}

export type AssetStatus = 'Planned' | 'Prompted' | 'Generated' | 'Integrated';
export type AssetPriority = 'P1' | 'P2' | 'P3' | 'P4';
export type AssetType = 'image' | 'video' | 'svg' | 'sequence';
export type AssetViewport = 'desktop' | 'mobile' | 'both';

export interface AssetManifestEntry {
  id: string;
  description: string;
  section: string;
  expectedFilename: string;
  expectedPath: string;
  promptPath: string;
  assetType: AssetType;
  targetResolution: string;
  aspectRatio: string;
  transparencyRequired: boolean;
  priority: AssetPriority;
  status: AssetStatus;
  source: string;
  licenceStatus: string;
  viewport: AssetViewport;
  fallbackPath: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ClientConfig {
  meta: {
    slug: string;
    seoTitle: string;
    seoDescription: string;
    noindex: boolean;
  };
  brand: {
    name: string;
    wordmark: string;
    shortMonogram: string;
    tagline: string;
    industry: string;
    city: string;
    market: string;
    instagramHandle: string;
    instagramUrl: string;
    studioCredit: string;
    isPortfolioConcept: boolean;
  };
  theme: {
    bgPrimary: string;
    bgSurface: string;
    bgGraphite: string;
    textInk: string;
    textPorcelain: string;
    textMuted: string;
    accent: string;
    accentContrast: string;
    fontDisplay: string;
    fontBody: string;
  };
  cta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    mediaType: 'video' | 'image';
    videoPath: string;
    mobileVideoPath: string;
    posterPath: string;
    mobilePosterPath: string;
  };
  services: Array<{
    id: string;
    title: string;
    summary: string;
    imagePath: string;
    span?: 'wide' | 'tall' | 'standard';
  }>;
  gallery: Array<{
    id: string;
    title: string;
    category: string;
    location: string;
    imagePath: string;
    alt: string;
  }>;
  about: {
    headline: string;
    body: string;
    highlights: string[];
    imagePath: string;
  };
  contact: {
    headline: string;
    note: string;
    address: string;
    hours: string;
    whatsappNumber: string;
    whatsappDemoLabel: string;
    enquiryEmailPlaceholder: string;
    serviceAreas: string[];
    allergenNotice: string;
    policyNotes: string[];
  };
}

export interface SiteConfig extends ClientConfig {
  navigation: NavItem[];
  eventTypes: string[];
  guestCountPresets: string[];
  deliveryOptions: string[];
}
