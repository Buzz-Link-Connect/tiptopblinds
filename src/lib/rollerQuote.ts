import type { LeadInput } from "./leads.server";

export const ROLLER_TYPES = ["Blockout", "Sunscreen / light filtering", "Double (day & night)", "Motorised", "Not sure yet"] as const;
export const WINDOW_COUNTS = ["1–3", "4–6", "7–10", "10+"] as const;

export interface RollerQuoteValues {
  name: string;
  phone: string;
  email: string;
  suburb: string;
  rollerType: string;
  windows: string;
  message: string;
  website?: string;
  company?: string;
}

export const ROLLER_QUOTE_LEAD_SOURCE = "Roller Blinds Quote (website)";

/** Builds the lead sent to the CRM; roller choice and window count go into the notes. */
export function buildRollerQuoteLead(v: RollerQuoteValues, sourcePage: string): LeadInput {
  const notes = [
    `Lead source: ${ROLLER_QUOTE_LEAD_SOURCE}`,
    `Which roller blinds: ${v.rollerType || "Not specified"}`,
    `Number of windows: ${v.windows || "Not specified"}`,
    ...(v.message.trim() ? [`Message: ${v.message.trim()}`] : []),
  ].join("\n");
  return {
    name: v.name.trim(),
    phone: v.phone.trim(),
    email: v.email.trim(),
    suburb: v.suburb.trim(),
    message: notes,
    sourcePage,
    formType: "roller_quote",
    website: v.website ?? "",
    company: v.company ?? "",
  };
}

export function rollerQuoteMissing(v: RollerQuoteValues): boolean {
  return !v.name.trim() || !v.phone.trim() || !v.email.trim() || !v.suburb.trim();
}

export async function submitRollerQuote(
  v: RollerQuoteValues,
  sourcePage: string,
  send: (body: LeadInput) => Promise<{ error: Error | null }>,
) {
  return send(buildRollerQuoteLead(v, sourcePage));
}
