"use client";

import dynamic from "next/dynamic";
import { useEnquiry } from "@/context/EnquiryContext";

const LazyPlanYourFeastModal = dynamic(
  () =>
    import("@/components/planner/PlanYourFeastModal").then(
      (mod) => mod.PlanYourFeastModal
    ),
  { ssr: false }
);

export function PlannerModalHost() {
  const { plannerOpen } = useEnquiry();
  if (!plannerOpen) return null;
  return <LazyPlanYourFeastModal />;
}
