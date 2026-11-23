import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import {
  BrochureLeadSchema, EstimatorSubmissionSchema, UploadRequestSchema, SignPlansSchema,
} from "./guestSubmissions.schemas";

const ip = () => getRequestIP({ xForwardedFor: true }) ?? "unknown";

export const submitBrochureLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => BrochureLeadSchema.parse(d))
  .handler(async ({ data }) => (await import("./guestSubmissions.server")).saveBrochureLead(data, ip()));

export const submitEstimatorLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => EstimatorSubmissionSchema.parse(d))
  .handler(async ({ data }) => (await import("./guestSubmissions.server")).saveEstimatorSubmission(data, ip()));

export const requestGuestUploads = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => UploadRequestSchema.parse(d))
  .handler(async ({ data }) => (await import("./guestSubmissions.server")).createGuestUploads(data, ip()));

export const signPlanUploads = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => SignPlansSchema.parse(d))
  .handler(async ({ data }) => (await import("./guestSubmissions.server")).signPlanFiles(data));
