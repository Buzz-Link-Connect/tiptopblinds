import type { z } from "zod";
import type { BrochureLeadSchema, EstimatorSubmissionSchema, UploadRequestSchema, SignPlansSchema } from "./guestSubmissions.schemas";

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function rateLimit(ip: string, endpoint: string, max: number) {
  const db = await admin();
  const { data } = await db.rpc("check_rate_limit", {
    p_ip_address: ip, p_endpoint: endpoint, p_max_requests: max, p_window_seconds: 600,
  });
  const row = Array.isArray(data) ? data[0] : data;
  if (row?.is_limited) throw new Error("Too many requests. Please try again shortly.");
}

export async function saveBrochureLead(input: z.infer<typeof BrochureLeadSchema>, ip: string) {
  await rateLimit(ip, "guest-brochure-lead", 10);
  const db = await admin();
  const { error } = await db.from("brochure_leads").insert(input);
  if (error) throw new Error("Could not save your details.");
  return { ok: true };
}

export async function saveEstimatorSubmission(input: z.infer<typeof EstimatorSubmissionSchema>, ip: string) {
  await rateLimit(ip, "guest-estimator-lead", 5);
  const db = await admin();
  const { error } = await db.from("estimator_leads").insert(input.lead);
  if (error) throw new Error("Could not save your estimate.");
  if (input.lineItems.length) {
    const { error: e2 } = await db
      .from("estimator_line_items")
      .insert(input.lineItems.map((li) => ({ ...li, lead_id: input.lead.id })));
    if (e2) console.warn("Estimator line items insert failed");
  }
  return { ok: true };
}

export async function createGuestUploads(input: z.infer<typeof UploadRequestSchema>, ip: string) {
  await rateLimit(ip, `guest-upload-${input.bucket}`, 10);
  const db = await admin();
  const uploads: { path: string; token: string }[] = [];
  for (const f of input.files) {
    const ext = (f.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "bin";
    const path = `${input.folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const { data, error } = await db.storage.from(input.bucket).createSignedUploadUrl(path);
    if (error || !data) throw new Error("Could not prepare upload.");
    uploads.push({ path: data.path, token: data.token });
  }
  return { uploads };
}

export async function signPlanFiles(input: z.infer<typeof SignPlansSchema>) {
  const db = await admin();
  const urls: string[] = [];
  for (const p of input.paths) {
    if (!p.startsWith(`${input.folder}/`) || p.includes("..")) continue;
    const { data } = await db.storage.from("contact-plans").createSignedUrl(p, 60 * 60 * 24 * 365);
    if (data?.signedUrl) urls.push(data.signedUrl);
  }
  return { urls };
}
