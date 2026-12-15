import type { z } from "zod";
import type { BrochureLeadSchema, EstimatorSubmissionSchema, UploadRequestSchema, SignPlansSchema } from "./guestSubmissions.schemas";
import { contactPhotoError } from "./contactQuote";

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

const EXTERNAL_PRODUCTS = ["awnings", "alfresco-zip-screens", "external-venetians", "external-roof-systems", "folding-arm-awnings"];

export async function saveEstimatorSubmission(input: z.infer<typeof EstimatorSubmissionSchema>, ip: string) {
  await rateLimit(ip, "guest-estimator-lead", 5);
  const db = await admin();
  const { calculateLeadScore } = await import("@/utils/estimatorScoring");
  const l = input.lead;
  const products = [...(l.recommended_products ?? []), ...input.lineItems.map((li) => li.product_type ?? "")];
  const { data: photos } = await db.storage.from("estimator-photos").list(l.id, { limit: 1 });
  // Lead score is always computed here; any client-supplied value is ignored.
  const lead_score = calculateLeadScore({
    timeline: l.timeline ?? "",
    windowCount: l.window_count ?? "",
    motorisationInterest: !!l.motorisation_interest,
    hasExternalProducts: products.some((p) => EXTERNAL_PRODUCTS.includes(p)),
    hasPhotos: (photos?.length ?? 0) > 0,
    totalEstimateHigh: Number(l.estimate_high ?? 0),
    contactComplete: !!(l.first_name && l.last_name && l.mobile && l.email && l.address),
    priorities: l.priorities ?? [],
  });
  const { error } = await db.from("estimator_leads").insert({ ...l, lead_score });
  if (error) throw new Error("Could not save your estimate.");
  if (input.lineItems.length) {
    const { error: e2 } = await db
      .from("estimator_line_items")
      .insert(input.lineItems.map((li) => ({ ...li, lead_id: input.lead.id })));
    if (e2) console.warn("Estimator line items insert failed");
  }
  return { ok: true };
}

const ALLOWED_EXT: Record<string, string[]> = {
  "estimator-photos": ["jpg", "jpeg", "png", "webp", "heic", "heif"],
  "contact-plans": ["pdf", "jpg", "jpeg", "png", "webp", "heic", "heif", "dwg", "dxf"],
};

async function ticketKey() {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.LOVABLE_CRON_SECRET;
  if (!secret) throw new Error("Upload service unavailable.");
  return crypto.subtle.importKey("raw", new TextEncoder().encode(`plan-ticket:${secret}`), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

async function issueTicket(paths: string[]) {
  const body = b64(new TextEncoder().encode(JSON.stringify({ paths, exp: Date.now() + 2 * 60 * 60 * 1000 })));
  const sig = await crypto.subtle.sign("HMAC", await ticketKey(), new TextEncoder().encode(body));
  return `${body}.${b64(sig)}`;
}
async function readTicket(ticket: string): Promise<string[]> {
  const [body, sig] = ticket.split(".");
  if (!body || !sig) return [];
  const ok = await crypto.subtle.verify("HMAC", await ticketKey(), unb64(sig), new TextEncoder().encode(body));
  if (!ok) return [];
  const parsed = JSON.parse(new TextDecoder().decode(unb64(body))) as { paths?: string[]; exp?: number };
  if (!parsed.exp || parsed.exp < Date.now() || !Array.isArray(parsed.paths)) return [];
  return parsed.paths;
}

export async function createGuestUploads(input: z.infer<typeof UploadRequestSchema>, ip: string) {
  await rateLimit(ip, `guest-upload-${input.bucket}`, 10);
  const db = await admin();
  const uploads: { path: string; token: string }[] = [];
  for (const f of input.files) {
    if (input.uploadType === "contact-photo") {
      if (f.size === undefined) throw new Error("The photo size could not be verified.");
      const photoError = contactPhotoError({
        name: f.name,
        size: f.size,
        ...(f.type !== undefined ? { type: f.type } : {}),
      });
      if (photoError) throw new Error(photoError);
    }
    const ext = (f.name.split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8);
    if (!ALLOWED_EXT[input.bucket]?.includes(ext)) throw new Error("That file type is not supported.");
    const path = `${input.folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const { data, error } = await db.storage.from(input.bucket).createSignedUploadUrl(path);
    if (error || !data) throw new Error("Could not prepare upload.");
    uploads.push({ path: data.path, token: data.token });
  }
  // Only plan uploads can later be turned into office download links, and only via this server-signed ticket.
  const ticket = input.bucket === "contact-plans" ? await issueTicket(uploads.map((u) => u.path)) : undefined;
  return { uploads, ticket };
}

export async function signPlanFiles(input: z.infer<typeof SignPlansSchema>) {
  const db = await admin();
  const issued = new Set(await readTicket(input.ticket));
  const urls: string[] = [];
  for (const p of input.paths) {
    if (!issued.has(p) || !p.startsWith(`${input.folder}/`) || p.includes("..")) continue;
    const { data } = await db.storage.from("contact-plans").createSignedUrl(p, 60 * 60 * 24 * 365);
    if (data?.signedUrl) urls.push(data.signedUrl);
  }
  return { urls };
}
