import { z } from "zod";

const s = (max: number) => z.string().trim().max(max);
const optS = (max: number) => z.string().trim().max(max).nullish();
const strArr = z.array(z.string().trim().max(200)).max(50).nullish();
const num = z.number().finite().min(0).max(100_000_000).nullish();

export const BrochureLeadSchema = z.object({
  name: s(100).min(1),
  email: s(255).min(3),
  phone: optS(30),
  suburb: optS(500),
  source_page: optS(200),
});

const LeadSchema = z.object({
  id: z.string().uuid(),
  property_type: optS(100), project_type: optS(100), window_count: optS(50),
  suburb: optS(100), postcode: optS(10), state: optS(10),
  in_service_area: z.boolean().nullish(), rooms: strArr, selection_mode: optS(50),
  priorities: strArr, recommended_products: strArr,
  first_name: s(100).min(1), last_name: s(100).min(1), mobile: s(30).min(1), email: s(255).min(3),
  address: optS(300), contact_suburb: optS(100), contact_postcode: optS(10),
  preferred_contact: optS(50), best_time: optS(50), timeline: optS(50), notes: optS(3000),
  consent: z.boolean().nullish(), estimate_low: num, estimate_high: num,
  lead_score: z.number().int().min(0).max(100).nullish(), tags: strArr,
  motorisation_interest: z.boolean().nullish(),
});

const LineItemSchema = z.object({
  area_name: optS(100), product_type: optS(100),
  width_mm: z.number().int().min(0).max(100000).nullish(),
  height_mm: z.number().int().min(0).max(100000).nullish(),
  mount_type: optS(50), access_difficulty: optS(50), window_shape: optS(50),
  quantity: z.number().int().min(1).max(500).nullish(),
  material_type: optS(50), fabric_tier: optS(50), motorised: z.boolean().nullish(),
  estimate_low: num, estimate_high: num,
});

export const EstimatorSubmissionSchema = z.object({
  lead: LeadSchema,
  lineItems: z.array(LineItemSchema).max(100),
});

const BUCKETS = ["estimator-photos", "contact-plans"] as const;
export const UploadRequestSchema = z.object({
  bucket: z.enum(BUCKETS),
  folder: z.string().uuid(),
  uploadType: z.literal("contact-photo").optional(),
  files: z.array(z.object({
    name: s(200).min(1),
    size: z.number().int().positive().max(20 * 1024 * 1024).optional(),
    type: s(100).optional(),
  })).min(1).max(10),
});
export const SignPlansSchema = z.object({
  folder: z.string().uuid(),
  paths: z.array(z.string().max(300)).max(10),
  ticket: z.string().min(10).max(5000),
});

