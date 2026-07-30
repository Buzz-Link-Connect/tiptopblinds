import { createServerFn } from "@tanstack/react-start";
import type { EstimatorTipsInput, Tip } from "./estimator-tips.server";

export const getEstimatorTips = createServerFn({ method: "POST" })
  .inputValidator((input: EstimatorTipsInput) => input)
  .handler(async ({ data }): Promise<{ tips: Tip[]; error?: string }> => {
    const { generateEstimatorTips } = await import("./estimator-tips.server");
    return generateEstimatorTips(data);
  });
