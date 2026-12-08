"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cateringPackages } from "@/data/catering-packages";
import { siteConfig } from "@/data/site-config";
import { buildWhatsAppLink, type WhatsAppEnquiryPayload } from "@/lib/whatsapp";
import type { FoodItem } from "@/types/ceylon";

const DRAFT_STORAGE_KEY = "ceylon_table_planner_draft_v1";

interface PlannerDraftSelections {
  selectedItemIds?: string[];
  selectedPackageIds?: string[];
  guestCount?: number;
  eventType?: string;
  servicePreference?: string;
}

function resolvePackageId(packageIdOrName: string): string {
  const trimmed = packageIdOrName.trim();
  const byId = cateringPackages.find((p) => p.id === trimmed);
  if (byId) return byId.id;

  const lower = trimmed.toLowerCase();
  const byName = cateringPackages.find((p) => p.name.toLowerCase() === lower);
  if (byName) return byName.id;

  // Map CateringServicesBento titles to closest catering package IDs
  const serviceMap: Record<string, string> = {
    "wedding catering": "premium-wedding-catering",
    "short eats & party platters": "short-eats-party-platters",
    "birthday & milestone celebrations": "yellow-rice-celebration-menu",
    "private family gatherings": "traditional-sri-lankan-feast",
    "corporate hospitality": "lamprais-collection",
    "cultural & community events": "traditional-sri-lankan-feast",
  };
  return serviceMap[lower] ?? trimmed;
}

export interface EnquiryContextValue {
  selectedItemIds: string[];
  selectedPackageIds: string[];
  selectedPackageId: string | null;
  guestCount: number;
  eventType: string;
  servicePreference: string;
  activeDish: FoodItem | null;
  mobileDrawerOpen: boolean;
  plannerOpen: boolean;
  plannerInitialStep: number;
  isSelected: (itemId: string) => boolean;
  isPackageSelected: (packageId: string) => boolean;
  addItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  toggleItem: (itemId: string) => void;
  clearItems: () => void;
  togglePackage: (packageId: string) => void;
  setSelectedPackageIds: React.Dispatch<React.SetStateAction<string[]>>;
  setSelectedPackageId: (packageId: string | null) => void;
  setGuestCount: (count: number) => void;
  setEventType: (eventType: string) => void;
  setServicePreference: (pref: string) => void;
  openDishModal: (dish: FoodItem) => void;
  closeDishModal: () => void;
  setMobileDrawerOpen: (open: boolean) => void;
  openPlanner: (step?: number) => void;
  closePlanner: () => void;
  scrollToSection: (href: string) => void;
  scrollToQuoteWithPackage: (packageId: string) => void;
  getWhatsAppPayload: (
    dishNameMap?: Map<string, string>,
    packageName?: string,
    extra?: Partial<WhatsAppEnquiryPayload>
  ) => {
    isDemoMode: boolean;
    url: string | null;
    message: string;
  };
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([]);
  const [guestCount, setGuestCount] = useState<number>(60);
  const [eventType, setEventType] = useState<string>("Wedding");
  const [servicePreference, setServicePreference] = useState<string>(
    "Venue Delivery & Setup"
  );
  const [activeDish, setActiveDish] = useState<FoodItem | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [plannerOpen, setPlannerOpen] = useState<boolean>(false);
  const [plannerInitialStep, setPlannerInitialStep] = useState<number>(1);
  const [draftHydrated, setDraftHydrated] = useState<boolean>(false);

  // Hydrate non-sensitive menu/occasion draft selections from sessionStorage only
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.sessionStorage.getItem(DRAFT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as PlannerDraftSelections;
          if (Array.isArray(parsed.selectedItemIds)) {
            setSelectedItemIds(
              parsed.selectedItemIds.filter(
                (v): v is string => typeof v === "string"
              )
            );
          }
          if (Array.isArray(parsed.selectedPackageIds)) {
            setSelectedPackageIds(
              parsed.selectedPackageIds.filter(
                (v): v is string => typeof v === "string"
              )
            );
          }
          if (typeof parsed.guestCount === "number" && parsed.guestCount >= 1) {
            setGuestCount(parsed.guestCount);
          }
          if (typeof parsed.eventType === "string" && parsed.eventType.trim()) {
            setEventType(parsed.eventType);
          }
          if (
            typeof parsed.servicePreference === "string" &&
            parsed.servicePreference.trim()
          ) {
            setServicePreference(parsed.servicePreference);
          }
        }
      } catch {
        // sessionStorage unavailable or malformed
      } finally {
        setDraftHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Persist ONLY non-sensitive selections in sessionStorage (never allergies or contact PII)
  useEffect(() => {
    if (!draftHydrated) return;
    try {
      const payload: PlannerDraftSelections = {
        selectedItemIds,
        selectedPackageIds,
        guestCount,
        eventType,
        servicePreference,
      };
      window.sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota / privacy mode errors
    }
  }, [
    draftHydrated,
    selectedItemIds,
    selectedPackageIds,
    guestCount,
    eventType,
    servicePreference,
  ]);

  const isSelected = useCallback(
    (itemId: string) => selectedItemIds.includes(itemId),
    [selectedItemIds]
  );

  const isPackageSelected = useCallback(
    (packageId: string) => selectedPackageIds.includes(packageId),
    [selectedPackageIds]
  );

  const addItem = useCallback((itemId: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId) ? prev : [...prev, itemId]
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setSelectedItemIds((prev) => prev.filter((id) => id !== itemId));
  }, []);

  const toggleItem = useCallback((itemId: string) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  }, []);

  const clearItems = useCallback(() => {
    setSelectedItemIds([]);
    setSelectedPackageIds([]);
  }, []);

  const togglePackage = useCallback((packageId: string) => {
    const resolved = resolvePackageId(packageId);
    setSelectedPackageIds((prev) =>
      prev.includes(resolved)
        ? prev.filter((id) => id !== resolved)
        : [...prev, resolved]
    );
  }, []);

  const setSelectedPackageId = useCallback((packageId: string | null) => {
    if (!packageId) {
      setSelectedPackageIds([]);
      return;
    }
    const resolved = resolvePackageId(packageId);
    setSelectedPackageIds((prev) =>
      prev.includes(resolved) ? prev : [resolved, ...prev]
    );
  }, []);

  const selectedPackageId = selectedPackageIds[0] ?? null;

  const openDishModal = useCallback((dish: FoodItem) => {
    setActiveDish(dish);
  }, []);

  const closeDishModal = useCallback(() => {
    setActiveDish(null);
  }, []);

  const openPlanner = useCallback((step = 1) => {
    const clamped = Math.min(9, Math.max(1, Math.round(step)));
    setMobileDrawerOpen(false);
    setActiveDish(null);
    setPlannerInitialStep(clamped);
    setPlannerOpen(true);
  }, []);

  const closePlanner = useCallback(() => {
    setPlannerOpen(false);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    setMobileDrawerOpen(false);
    if (typeof document === "undefined") return;
    window.dispatchEvent(new Event("ceylon:force-mount"));
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToQuoteWithPackage = useCallback(
    (packageIdOrName: string) => {
      const resolved = resolvePackageId(packageIdOrName);
      setSelectedPackageIds((prev) =>
        prev.includes(resolved) ? prev : [...prev, resolved]
      );
      if (packageIdOrName.toLowerCase().includes("wedding")) {
        setEventType("Wedding");
      } else if (packageIdOrName.toLowerCase().includes("birthday")) {
        setEventType("Birthday");
      } else if (packageIdOrName.toLowerCase().includes("corporate")) {
        setEventType("Corporate Event");
      } else if (packageIdOrName.toLowerCase().includes("community")) {
        setEventType("Community Celebration");
      } else if (packageIdOrName.toLowerCase().includes("family")) {
        setEventType("Family Gathering");
      }
      openPlanner(3);
    },
    [openPlanner]
  );

  const getWhatsAppPayload = useCallback(
    (
      dishNameMap?: Map<string, string>,
      packageName?: string,
      extra?: Partial<WhatsAppEnquiryPayload>
    ) => {
      const dishNames = selectedItemIds.map(
        (id) => dishNameMap?.get(id) ?? id.replace(/-/g, " ")
      );
      const packageLabelList = selectedPackageIds
        .map((id) => cateringPackages.find((p) => p.id === id)?.name ?? id)
        .join(", ");

      return buildWhatsAppLink(siteConfig.contact.whatsappNumber, {
        guestCount,
        eventType,
        selectedPackage:
          packageName ?? (packageLabelList || undefined),
        selectedDishes: dishNames,
        ...extra,
      });
    },
    [selectedItemIds, selectedPackageIds, guestCount, eventType]
  );

  const value = useMemo<EnquiryContextValue>(
    () => ({
      selectedItemIds,
      selectedPackageIds,
      selectedPackageId,
      guestCount,
      eventType,
      servicePreference,
      activeDish,
      mobileDrawerOpen,
      plannerOpen,
      plannerInitialStep,
      isSelected,
      isPackageSelected,
      addItem,
      removeItem,
      toggleItem,
      clearItems,
      togglePackage,
      setSelectedPackageIds,
      setSelectedPackageId,
      setGuestCount,
      setEventType,
      setServicePreference,
      openDishModal,
      closeDishModal,
      setMobileDrawerOpen,
      openPlanner,
      closePlanner,
      scrollToSection,
      scrollToQuoteWithPackage,
      getWhatsAppPayload,
    }),
    [
      selectedItemIds,
      selectedPackageIds,
      selectedPackageId,
      guestCount,
      eventType,
      servicePreference,
      activeDish,
      mobileDrawerOpen,
      plannerOpen,
      plannerInitialStep,
      isSelected,
      isPackageSelected,
      addItem,
      removeItem,
      toggleItem,
      clearItems,
      togglePackage,
      setSelectedPackageId,
      openDishModal,
      closeDishModal,
      openPlanner,
      closePlanner,
      scrollToSection,
      scrollToQuoteWithPackage,
      getWhatsAppPayload,
    ]
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return ctx;
}
