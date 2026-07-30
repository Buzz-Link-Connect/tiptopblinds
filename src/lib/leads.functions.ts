import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import type { LeadInput, LeadResult } from "./leads.server";

export const sendLead = createServerFn({ method: "POST" })
  .inputValidator((input: LeadInput) => input)
  .handler(async ({ data }): Promise<LeadResult> => {
    const { processLead } = await import("./leads.server");
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    return processLead(data, ip);
  });
