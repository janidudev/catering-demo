export interface WhatsAppEnquiryPayload {
  guestCount?: number;
  eventType?: string;
  selectedPackage?: string;
  selectedDishes?: string[];
  townOrCity?: string;
  eventDate?: string;
  customMessage?: string;
}

/**
 * Formats a structured Sri Lankan catering WhatsApp enquiry message in British English.
 */
export function buildWhatsAppMessage(payload: WhatsAppEnquiryPayload): string {
  const lines: string[] = [
    "Hello Ceylon Table,",
    "I would like to enquire about Sri Lankan catering for an upcoming event in England.",
  ];

  if (payload.eventType) {
    lines.push(`• Occasion: ${payload.eventType}`);
  }
  if (payload.guestCount && payload.guestCount > 0) {
    lines.push(`• Estimated Guests: ${payload.guestCount}`);
  }
  if (payload.eventDate) {
    lines.push(`• Preferred Date: ${payload.eventDate}`);
  }
  if (payload.townOrCity) {
    lines.push(`• Location: ${payload.townOrCity}`);
  }
  if (payload.selectedPackage) {
    lines.push(`• Package Interest: ${payload.selectedPackage}`);
  }
  if (payload.selectedDishes && payload.selectedDishes.length > 0) {
    lines.push(`• Selected Dishes: ${payload.selectedDishes.join(", ")}`);
  }
  if (payload.customMessage) {
    lines.push(`• Notes: ${payload.customMessage}`);
  }

  lines.push("Could you please share availability and a bespoke quote?");
  return lines.join("\n");
}

/**
 * Strips non-digit characters from a configured WhatsApp number.
 */
export function sanitizeWhatsAppNumber(raw?: string | null): string {
  if (!raw) return "";
  return raw.replace(/[^\d]/g, "");
}

/**
 * Returns whether a live WhatsApp number is configured, plus a safe `wa.me` URL when present.
 * When `whatsappNumber` is blank (portfolio preview mode), returns `isDemoMode: true` and `url: null`.
 */
export function buildWhatsAppLink(
  whatsappNumber: string | undefined | null,
  payload: WhatsAppEnquiryPayload
): {
  isDemoMode: boolean;
  url: string | null;
  message: string;
} {
  const message = buildWhatsAppMessage(payload);
  const digits = sanitizeWhatsAppNumber(whatsappNumber);

  if (!digits) {
    return {
      isDemoMode: true,
      url: null,
      message,
    };
  }

  return {
    isDemoMode: false,
    url: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
    message,
  };
}
