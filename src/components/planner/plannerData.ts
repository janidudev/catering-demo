import { cateringPackages } from "@/data/catering-packages";
import { foodMenu } from "@/data/food-menu";
import { siteConfig } from "@/data/site-config";
import { resolveCardThumbPath } from "@/lib/assets";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import type { FoodItem } from "@/types/ceylon";

export interface PlannerStepMeta {
  step: number;
  eyebrow: string;
  headline: string;
  question: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
}

export const PLANNER_STEPS: PlannerStepMeta[] = [
  {
    step: 1,
    eyebrow: "Step 01 · The Occasion",
    headline: "Every great gathering starts somewhere.",
    question: "What are we celebrating?",
    subtitle:
      "Choose the occasion that best describes your event so we can shape the rhythm of the menu.",
    imagePath: "/assets/images/catering/wedding-catering.png",
    imageAlt: "Contemporary English banquet table dressed for a Sri Lankan celebration",
  },
  {
    step: 2,
    eyebrow: "Step 02 · Guest Numbers",
    headline: "Good food is better together.",
    question: "How many guests are joining us?",
    subtitle:
      "An approximate figure is completely fine — this helps estimate portioning and service style.",
    imagePath: "/assets/images/events/scene-02-buffet.png",
    imageAlt: "Generous Sri Lankan buffet spread arranged for wedding and party guests",
  },
  {
    step: 3,
    eyebrow: "Step 03 · Culinary Direction",
    headline: "Let's talk flavours.",
    question: "What kind of feast do you have in mind?",
    subtitle:
      "Select one or more catering collections, or let us guide you towards the ideal combination.",
    imagePath: "/assets/images/food/rice/yellow-rice.png",
    imageAlt: "Fragrant Sri Lankan yellow rice garnished with cashews and fried shallots",
  },
  {
    step: 4,
    eyebrow: "Step 04 · Personalise Dishes",
    headline: "Your feast, your favourites.",
    question: "Would you like to shortlist specific dishes?",
    subtitle:
      "Optional — pick favourites across our menu chapters, or skip and let the catering team recommend a balanced menu.",
    imagePath: "/assets/images/food/lamprais/lamprais-open.png",
    imageAlt: "Authentic Sri Lankan Burgher lamprais unwrapped in banana leaf",
  },
  {
    step: 5,
    eyebrow: "Step 05 · Date & Location",
    headline: "Let's set the scene.",
    question: "When and where is your gathering?",
    subtitle:
      "Share your preferred date (DD/MM/YYYY) or mark it flexible, along with your town, city, and postal or ZIP code.",
    imagePath: "/assets/images/events/scene-03-event-space.png",
    imageAlt: "Light-filled English dining hall prepared for event catering",
  },
  {
    step: 6,
    eyebrow: "Step 06 · Service Style",
    headline: "We'll make it work for your occasion.",
    question: "How would you prefer to receive your catering?",
    subtitle:
      "Select your requested service preference below — final logistics are always confirmed directly with the catering provider.",
    imagePath: "/assets/images/catering/short-eats-platters.png",
    imageAlt: "Freshly arranged Sri Lankan short eats platters ready for service",
  },
  {
    step: 7,
    eyebrow: "Step 07 · Dietary & Allergens",
    headline: "Everyone deserves a delicious experience.",
    question: "Any dietary preferences or allergies to factor in?",
    subtitle:
      "Tell us about dietary traditions, spice comfort levels, and any food allergies or intolerances among your guests.",
    imagePath: "/assets/images/story/fresh-spices.png",
    imageAlt: "Whole Ceylon spices, curry leaves, turmeric, and fresh coconut",
  },
  {
    step: 8,
    eyebrow: "Step 08 · Contact Details",
    headline: "We're almost ready to plan your feast.",
    question: "Where should we prepare your quote summary?",
    subtitle:
      "Enter your details below to review your complete personalised feast brief in the final step.",
    imagePath: "/assets/images/preparation/scene-04-finished-dish.png",
    imageAlt: "Slow-simmered Sri Lankan curry plated warm with fragrant rice",
  },
  {
    step: 9,
    eyebrow: "Step 09 · Review & Enquire",
    headline: "Your feast awaits.",
    question: "Review your personalised catering brief.",
    subtitle:
      "Check any detail, jump back to edit without losing your selections, or send your tailored home-cooked catering enquiry.",
    imagePath: "/assets/images/hero/scene-04-final-composition.png",
    imageAlt: "Complete Sri Lankan feast overhead composition on dark stone",
  },
];

export interface OccasionOption {
  id: string;
  label: string;
  caption: string;
}

export const OCCASION_OPTIONS: OccasionOption[] = [
  { id: "Wedding", label: "Wedding", caption: "Poruwa, reception & evening banquets" },
  { id: "Birthday", label: "Birthday", caption: "Milestone dinners & lively gatherings" },
  { id: "Family Gathering", label: "Family Gathering", caption: "Warm home feasts & traditional tables" },
  { id: "Corporate Event", label: "Corporate Event", caption: "Client hospitality & team lunches" },
  { id: "Community Celebration", label: "Community Celebration", caption: "Avurudu, cultural & charity events" },
  { id: "Anniversary", label: "Anniversary", caption: "Intimate celebratory dining" },
  { id: "Private Party", label: "Private Party", caption: "Short eats platters & evening bites" },
  { id: "Something Else", label: "Something Else", caption: "Tell us what you have in mind" },
];

export const GUEST_QUICK_PILLS = [
  { label: "20 guests", value: 20 },
  { label: "50 guests", value: 50 },
  { label: "100 guests", value: 100 },
  { label: "150 guests", value: 150 },
  { label: "250+ guests", value: 250 },
] as const;

export interface FeastOptionCard {
  id: string;
  name: string;
  tagline: string;
  imagePath: string;
}

export const FEAST_OPTION_CARDS: FeastOptionCard[] = [
  {
    id: "traditional-sri-lankan-feast",
    name: "Traditional Sri Lankan Feast",
    tagline: "Classic rice, slow-simmered curries & fresh sambols",
    imagePath: "/assets/images/food/rice/traditional-rice-and-curry.png",
  },
  {
    id: "yellow-rice-celebration-menu",
    name: "Yellow Rice Celebration",
    tagline: "Turmeric coconut rice, cashew curry & brinjal moju",
    imagePath: "/assets/images/food/rice/yellow-rice.png",
  },
  {
    id: "lamprais-collection",
    name: "Lamprais Collection",
    tagline: "Banana-leaf baked Burgher samba rice parcels",
    imagePath: "/assets/images/food/lamprais/lamprais-open.png",
  },
  {
    id: "fried-rice-devilled-dishes",
    name: "Fried Rice & Devilled Dishes",
    tagline: "Wok-tossed basmati & glossy sweet-chilli plates",
    imagePath: "/assets/images/food/rice/chicken-fried-rice.png",
  },
  {
    id: "short-eats-party-platters",
    name: "Short Eats & Savoury Platters",
    tagline: "Crisp fish rolls, cutlets, malu paan & patties",
    imagePath: "/assets/images/food/short-eats/whole/fish-rolls-whole.png",
  },
  {
    id: "hoppers-traditional-favourites",
    name: "Hoppers & Traditional Favourites",
    tagline: "Lacy egg hoppers, string hoppers & sizzling kottu",
    imagePath: "/assets/images/food/traditional-favourites/egg-hoppers.png",
  },
  {
    id: "vegetarian-collection",
    name: "Vegetarian Collection",
    tagline: "Polos, creamy parippu, cashew curry & fresh greens",
    imagePath: "/assets/images/food/accompaniments/polos-curry.png",
  },
  {
    id: "dessert-collection",
    name: "Sweet Endings",
    tagline: "Kithul watalappan, love cake & festive sweetmeats",
    imagePath: "/assets/images/food/desserts/watalappan.png",
  },
  {
    id: "build-your-own-menu",
    name: "Build My Own Menu",
    tagline: "Hand-pick dishes from every culinary chapter",
    imagePath: "/assets/images/catering/custom-catering.png",
  },
  {
    id: "help-me-decide",
    name: "Help Me Decide",
    tagline: "Share your occasion & let us suggest the balance",
    imagePath: "/assets/images/story/traditional-meal.png",
  },
];

export type Step4CategoryTabId =
  | "rice"
  | "curries"
  | "devilled"
  | "accompaniments"
  | "short-eats"
  | "street-food"
  | "desserts";

export const STEP4_CATEGORY_TABS: Array<{
  id: Step4CategoryTabId;
  label: string;
}> = [
  { id: "rice", label: "Rice" },
  { id: "curries", label: "Curries" },
  { id: "devilled", label: "Devilled" },
  { id: "accompaniments", label: "Accompaniments" },
  { id: "short-eats", label: "Short Eats" },
  { id: "street-food", label: "Traditional Favourites" },
  { id: "desserts", label: "Desserts" },
];

export function getDishesForStep4Tab(tab: Step4CategoryTabId): FoodItem[] {
  if (tab === "curries") {
    return foodMenu.filter(
      (d) => d.category === "curries-bold" && d.promptRef.includes("/curries/")
    );
  }
  if (tab === "devilled") {
    return foodMenu.filter(
      (d) => d.category === "curries-bold" && d.promptRef.includes("/devilled-dishes/")
    );
  }
  return foodMenu.filter((d) => d.category === tab);
}

export const SERVICE_PREFERENCE_OPTIONS = [
  {
    id: "Venue Delivery & Setup",
    title: "Venue Delivery & Setup",
    description:
      "Delivered to your venue and arranged cleanly ready for buffet or table service.",
  },
  {
    id: "Delivery Only",
    title: "Delivery Only",
    description:
      "Convenient hot or ready-to-serve drop-off directly to your home or event venue.",
  },
  {
    id: "Collection",
    title: "Collection",
    description:
      "Prepared for scheduled collection at an agreed time window.",
  },
  {
    id: "Not Sure Yet",
    title: "Not Sure Yet",
    description:
      "Happy to discuss the smoothest option once guest count and venue are reviewed.",
  },
] as const;

export const DIETARY_CHIP_OPTIONS = [
  "Vegetarian",
  "Vegan",
  "Halal requirements",
  "Mild spice preference",
  "Other dietary requirements",
  "No special preferences",
] as const;

export type AllergyStatusChoice = "Yes" | "No" | "Not sure yet";

export interface PlannerFormState {
  customOccasionNote: string;
  dateFlexible: boolean;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
  flexibleDateNote: string;
  townOrCity: string;
  postcode: string;
  dietaryTags: string[];
  dietaryNotes: string;
  allergyStatus: AllergyStatusChoice | "";
  allergyDetails: string;
  fullName: string;
  email: string;
  phone: string;
  additionalInfo: string;
}

export const INITIAL_PLANNER_FORM_STATE: PlannerFormState = {
  customOccasionNote: "",
  dateFlexible: false,
  dateDay: "",
  dateMonth: "",
  dateYear: "",
  flexibleDateNote: "",
  townOrCity: "",
  postcode: "",
  dietaryTags: [],
  dietaryNotes: "",
  allergyStatus: "",
  allergyDetails: "",
  fullName: "",
  email: "",
  phone: "",
  additionalInfo: "",
};

export function formatUkEventDate(form: PlannerFormState): string {
  if (form.dateFlexible) {
    return form.flexibleDateNote.trim()
      ? `Flexible (${form.flexibleDateNote.trim()})`
      : "My date is flexible";
  }
  const d = form.dateDay.trim().padStart(2, "0");
  const m = form.dateMonth.trim().padStart(2, "0");
  const y = form.dateYear.trim();
  if (!d || !m || !y) return "Not yet specified";
  return `${d}/${m}/${y}`;
}

export function isValidUkDateParts(day: string, month: string, year: string): boolean {
  if (!/^\d{1,2}$/.test(day) || !/^\d{1,2}$/.test(month) || !/^\d{4}$/.test(year)) {
    return false;
  }
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  if (y < 2025 || y > 2032 || m < 1 || m > 12 || d < 1 || d > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function getFeastCardLabel(id: string): string {
  const card = FEAST_OPTION_CARDS.find((c) => c.id === id);
  if (card) return card.name;
  const pkg = cateringPackages.find((p) => p.id === id);
  return pkg?.name ?? id;
}

/**
 * Resolves lightweight 400w WebP thumbnail image paths for planner cards safely.
 */
export function resolvePlannerThumb(
  requestedPath: string,
  fallback = "/assets/images/placeholders/dark-dish.svg"
): string {
  return resolveCardThumbPath(requestedPath, fallback);
}

export function buildFullPlannerSummaryLines(params: {
  eventType: string;
  guestCount: number;
  selectedPackageIds: string[];
  selectedItemIds: string[];
  servicePreference: string;
  form: PlannerFormState;
}): string {
  const {
    eventType,
    guestCount,
    selectedPackageIds,
    selectedItemIds,
    servicePreference,
    form,
  } = params;

  const dishMap = new Map(foodMenu.map((d) => [d.id, d.name]));
  const occasionLabel =
    eventType === "Something Else" && form.customOccasionNote.trim()
      ? `Something Else (${form.customOccasionNote.trim()})`
      : eventType;

  const packageLabels =
    selectedPackageIds.length > 0
      ? selectedPackageIds.map(getFeastCardLabel).join(", ")
      : "Open to recommendations";

  const dishLabels =
    selectedItemIds.length > 0
      ? selectedItemIds.map((id) => dishMap.get(id) ?? id).join(", ")
      : "Let the catering team recommend a menu";

  const dietarySummary =
    form.dietaryTags.length > 0 ? form.dietaryTags.join(", ") : "None specified";

  const allergySummary =
    form.allergyStatus === "Yes"
      ? `Yes — ${form.allergyDetails.trim() || "Details to be confirmed"}`
      : form.allergyStatus || "Not specified";

  const formattedDate = formatUkEventDate(form);
  const locationLabel = [
    form.townOrCity.trim(),
    form.postcode.trim().toUpperCase(),
  ]
    .filter(Boolean)
    .join(", ");

  return [
    "CEYLON TABLE — HOME-COOKED DELIVERY & CATERING ENQUIRY",
    `Contact: ${form.fullName.trim() || "Not provided"}`,
    `Email: ${form.email.trim() || "Not provided"}`,
    `UK Phone: ${form.phone.trim() || "Not provided"}`,
    `Occasion: ${occasionLabel}`,
    `Estimated Guests: ${guestCount}`,
    `Event Date (UK): ${formattedDate}`,
    `Location: ${locationLabel || "England, UK"}`,
    `Requested Service Preference: ${servicePreference} (subject to confirmation)`,
    `Feast Style / Collections: ${packageLabels}`,
    `Shortlisted Dishes (${selectedItemIds.length}): ${dishLabels}`,
    `Dietary Preferences: ${dietarySummary}${form.dietaryNotes.trim() ? ` (${form.dietaryNotes.trim()})` : ""}`,
    `Allergies / Intolerances: ${allergySummary}`,
    `Additional Notes: ${form.additionalInfo.trim() || "None"}`,
  ].join("\n");
}

export function buildPlannerWhatsAppPayload(params: {
  eventType: string;
  guestCount: number;
  selectedPackageIds: string[];
  selectedItemIds: string[];
  servicePreference: string;
  form: PlannerFormState;
}) {
  const dishMap = new Map(foodMenu.map((d) => [d.id, d.name]));
  const dishNames = params.selectedItemIds.map((id) => dishMap.get(id) ?? id);
  const packageNames = params.selectedPackageIds.map(getFeastCardLabel).join(", ");
  const dateText = formatUkEventDate(params.form);
  const locationText = [
    params.form.townOrCity.trim(),
    params.form.postcode.trim().toUpperCase(),
  ]
    .filter(Boolean)
    .join(", ");

  const dietarySummary =
    params.form.dietaryTags.length > 0
      ? params.form.dietaryTags.join(", ")
      : "None specified";
  const allergyText =
    params.form.allergyStatus === "Yes"
      ? `Yes — ${params.form.allergyDetails.trim() || "please discuss"}`
      : params.form.allergyStatus || "Not specified";

  const customNotes = [
    `Service Preference (requested): ${params.servicePreference}`,
    `Dietary: ${dietarySummary}${params.form.dietaryNotes.trim() ? ` (${params.form.dietaryNotes.trim()})` : ""}`,
    `Allergies / Intolerances: ${allergyText}`,
    params.form.fullName.trim() ? `Name: ${params.form.fullName.trim()}` : "",
    params.form.phone.trim() ? `Phone: ${params.form.phone.trim()}` : "",
    params.form.additionalInfo.trim() ? `Additional info: ${params.form.additionalInfo.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  return buildWhatsAppLink(siteConfig.contact.whatsappNumber, {
    eventType:
      params.eventType === "Something Else" && params.form.customOccasionNote.trim()
        ? `${params.eventType} (${params.form.customOccasionNote.trim()})`
        : params.eventType,
    guestCount: params.guestCount,
    eventDate: dateText,
    townOrCity: locationText || "England, UK",
    selectedPackage: packageNames || undefined,
    selectedDishes: dishNames,
    customMessage: customNotes,
  });
}
