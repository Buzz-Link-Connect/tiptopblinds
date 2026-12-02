import { sendLead } from "./leads.functions";
import type { LeadInput } from "./leads.server";
import { trackLeadSubmission } from "./trackLead";

/**
 * Client-side helper that mirrors the previous edge-function call shape:
 * resolves to `{ error }` so callers can keep their existing handling.
 */
export async function sendToGhl(body: LeadInput): Promise<{ error: Error | null }> {
  try {
    const result = await sendLead({ data: body });
    if (result.success) trackLeadSubmission({ formName: body.formType || body.sourcePage || "website form" });
    return { error: result.success ? null : new Error(result.error || "Lead delivery failed") };
  } catch (e) {
    return { error: e instanceof Error ? e : new Error("Lead delivery failed") };
  }
}
