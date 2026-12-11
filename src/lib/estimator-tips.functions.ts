import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import type { Tip } from "./estimator-tips.server";

const str = z.string().trim().max(100);
const TipsInputSchema = z.object({
  products: z.array(str).max(20).optional(),
  rooms: z.array(str).max(30).optional(),
  propertyType: str.optional(),
  motorisation: str.optional(),
  priorities: z.array(str).max(20).optional(),
  totalLow: z.number().finite().min(0).max(10_000_000).optional(),
  totalHigh: z.number().finite().min(0).max(10_000_000).optional(),
});

export const getEstimatorTips = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => TipsInputSchema.parse(input))
  .handler(async ({ data }): Promise<{ tips: Tip[]; error?: string }> => {
    const { generateEstimatorTips, isTipsRateLimited } = await import("./estimator-tips.server");
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    if (await isTipsRateLimited(ip)) return { tips: [] };
    return generateEstimatorTips(data);
  });
