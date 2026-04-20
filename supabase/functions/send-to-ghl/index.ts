import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Form types with delivery method: "api" uses Contacts API (tags work), "webhook" uses inbound webhook
const WEBHOOK_CONFIG: Record<string, { envVar: string; tags: string[]; leadSource: string; method?: "api" | "webhook" }> = {
  "awnings_offer": {
    envVar: "GHL_WEBHOOK_AWNINGS",
    tags: ["Awnings Offer", "Website Lead", "$1000 Off Promo"],
    leadSource: "Awnings Offer Popup - $1000 Off",
  },
  "zipscreen_offer": {
    envVar: "GHL_WEBHOOK_ZIPSCREEN",
    tags: ["Zipscreen Offer", "Website Lead", "$1000 Off Promo", "Autumn Offer"],
    leadSource: "Zipscreen Autumn Offer - Save $1,000",
    method: "api",
  },
  "exit_intent": {
    envVar: "GHL_WEBHOOK_EXIT_INTENT",
    tags: ["Exit Intent", "Website Lead", "Special Offer"],
    leadSource: "Exit Intent Popup - Special Offer",
  },
  "exit_intent_zipscreen": {
    envVar: "GHL_WEBHOOK_ZIPSCREEN",
    tags: ["Exit Intent", "Website Lead", "Zipscreen Offer", "$1000 Off Promo", "Autumn Offer"],
    leadSource: "Exit Intent - Zipscreen Autumn Offer",
    method: "api",
  },
  "motorised_blinds_offer": {
    envVar: "GHL_WEBHOOK_URL",
    tags: ["Motorised Blinds Offer", "Website Lead", "40% Off Promo"],
    leadSource: "Motorised Roller Blinds - 40% Off Offer",
    method: "api",
  },
  "brochure": {
    envVar: "GHL_WEBHOOK_BROCHURE",
    tags: ["Brochure Download", "Website Lead"],
    leadSource: "Website Brochure Download",
  },
  "callback": {
    envVar: "GHL_WEBHOOK_CALLBACK",
    tags: ["Request a Call Back", "Website Lead", "Hot Lead"],
    leadSource: "Website - Request a Call Back",
  },
  "plans_upload": {
    envVar: "GHL_WEBHOOK_PLANS",
    tags: ["Plans Upload", "Website Lead", "Builder/Renovator"],
    leadSource: "Website - Submit Your Plans",
  },
  // Fallback for legacy requests without formType
  "default": {
    envVar: "GHL_WEBHOOK_URL",
    tags: ["Website Lead"],
    leadSource: "Website Form",
  },
};

// Input validation schema with strict limits
const LeadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email format").max(255, "Email too long").optional().or(z.literal("")),
  phone: z.string().trim().max(20, "Phone too long").regex(/^[\d\s\-+()]*$/, "Invalid phone format").optional().or(z.literal("")),
  suburb: z.string().trim().max(100, "Suburb too long").optional().or(z.literal("")).nullable(),
  message: z.string().trim().max(1000, "Message too long").optional().or(z.literal("")),
  sourcePage: z.string().trim().max(500, "Source page too long").optional().or(z.literal("")),
  fileUrls: z.array(z.string().url()).max(10).optional(),
  formType: z.enum(["awnings_offer", "zipscreen_offer", "exit_intent", "exit_intent_zipscreen", "motorised_blinds_offer", "brochure", "callback", "plans_upload", "default"]).optional(),
  // Honeypot fields - must be empty for legitimate submissions
  website: z.string().max(0, "Bot detected").optional().or(z.literal("")),
  company: z.string().max(0, "Bot detected").optional().or(z.literal("")),
});

// Rate limiting constants
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_SECONDS = 60;

// Sanitize string to prevent injection
function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim();
}

// Check rate limit using database (persists across cold starts)
async function checkRateLimit(
  supabaseUrl: string,
  serviceKey: string,
  ip: string,
  endpoint: string
): Promise<{ isLimited: boolean; currentCount: number }> {
  try {
    // Use fetch directly to call the RPC function to avoid TypeScript generic issues
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/check_rate_limit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
      },
      body: JSON.stringify({
        p_ip_address: ip,
        p_endpoint: endpoint,
        p_max_requests: RATE_LIMIT_MAX,
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
      }),
    });

    if (!response.ok) {
      console.error("Rate limit check error:", await response.text());
      // Fail open - allow request if rate limit check fails
      return { isLimited: false, currentCount: 0 };
    }

    const data = await response.json();
    const result = data?.[0];
    return {
      isLimited: result?.is_limited ?? false,
      currentCount: result?.current_count ?? 0,
    };
  } catch (err) {
    console.error("Rate limit check exception:", err);
    return { isLimited: false, currentCount: 0 };
  }
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Initialize Supabase client with service role for rate limiting
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("Missing Supabase configuration");
    return new Response(
      JSON.stringify({ error: "Service temporarily unavailable" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }

  try {
    // Get client IP for rate limiting
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("x-real-ip") || 
                     "unknown";
    
    // Database-backed rate limiting (persists across cold starts)
    const { isLimited, currentCount } = await checkRateLimit(
      supabaseUrl,
      supabaseServiceKey,
      clientIP,
      "send-to-ghl"
    );

    if (isLimited) {
      console.warn("Rate limit exceeded:", {
        ip: clientIP.substring(0, 8) + "***", // Partial IP for debugging
        count: currentCount,
        endpoint: "send-to-ghl",
      });
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Parse and validate request body
    let rawData: unknown;
    try {
      rawData = await req.json();
    } catch {
      return new Response(
        JSON.stringify({ error: "Invalid request format" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate with zod schema (includes honeypot field validation)
    const parseResult = LeadSchema.safeParse(rawData);
    if (!parseResult.success) {
      // Check if honeypot fields were filled (bot detected)
      const honeypotError = parseResult.error.errors.find(
        (e) => e.path[0] === "website" || e.path[0] === "company"
      );
      if (honeypotError) {
        console.warn("Bot detected via honeypot");
        // Return success to avoid alerting bots
        return new Response(
          JSON.stringify({ success: true, message: "Lead received" }),
          {
            status: 200,
            headers: { "Content-Type": "application/json", ...corsHeaders },
          }
        );
      }

      console.warn("Validation failed:", parseResult.error.flatten());
      return new Response(
        JSON.stringify({ error: "Invalid input. Please check your details and try again." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const leadData = parseResult.data;

    // Additional honeypot check - reject if fields have any content
    if (leadData.website || leadData.company) {
      console.warn("Bot detected via honeypot content");
      return new Response(
        JSON.stringify({ success: true, message: "Lead received" }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    // Get webhook config based on form type
    const formType = leadData.formType || "default";
    const webhookConfig = WEBHOOK_CONFIG[formType] || WEBHOOK_CONFIG["default"];
    
    // Try form-specific webhook first, fall back to default
    let webhookUrl = Deno.env.get(webhookConfig.envVar);
    if (!webhookUrl && formType !== "default") {
      console.info(`No specific webhook for ${formType}, falling back to default`);
      webhookUrl = Deno.env.get("GHL_WEBHOOK_URL");
    }
    
    if (!webhookUrl) {
      console.error("No webhook URL configured");
      return new Response(
        JSON.stringify({ error: "Service temporarily unavailable" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Sanitize all string inputs
    const sanitizedData = {
      name: sanitizeString(leadData.name),
      email: leadData.email ? sanitizeString(leadData.email) : "",
      phone: leadData.phone ? sanitizeString(leadData.phone) : "",
      suburb: leadData.suburb ? sanitizeString(leadData.suburb) : "",
      message: leadData.message ? sanitizeString(leadData.message) : "",
      sourcePage: leadData.sourcePage ? sanitizeString(leadData.sourcePage) : webhookConfig.leadSource,
    };

    // Generate a correlation ID for debugging (no PII in logs)
    const leadId = crypto.randomUUID().substring(0, 8);

    // Log without PII - only metadata for debugging
    console.info("Processing lead:", {
      leadId,
      formType,
      hasName: !!sanitizedData.name,
      hasEmail: !!sanitizedData.email,
      hasPhone: !!sanitizedData.phone,
      hasSuburb: !!sanitizedData.suburb,
      hasMessage: !!sanitizedData.message,
      source: sanitizedData.sourcePage,
      webhookEnv: webhookConfig.envVar,
      timestamp: new Date().toISOString(),
    });

    // Determine delivery method
    const useApi = webhookConfig.method === "api";
    let ghlResponse: Response;

    if (useApi) {
      // Use GHL Contacts API directly — tags are applied reliably
      const apiKey = Deno.env.get("GHL_API_KEY");
      const locationId = Deno.env.get("GHL_LOCATION_ID");

      if (!apiKey || !locationId) {
        console.error("Missing GHL_API_KEY or GHL_LOCATION_ID for API delivery");
        return new Response(
          JSON.stringify({ error: "Service temporarily unavailable" }),
          { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }

      ghlResponse = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Version: "2021-07-28",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locationId,
          firstName: sanitizedData.name.split(" ")[0],
          lastName: sanitizedData.name.split(" ").slice(1).join(" ") || "",
          name: sanitizedData.name,
          email: sanitizedData.email || undefined,
          phone: sanitizedData.phone || undefined,
          tags: webhookConfig.tags,
          source: webhookConfig.leadSource,
          customFields: [
            ...(sanitizedData.suburb ? [{ key: "suburb", field_value: sanitizedData.suburb }] : []),
            { key: "source_page", field_value: sanitizedData.sourcePage },
            { key: "form_type", field_value: formType },
            ...(sanitizedData.message ? [{ key: "message", field_value: sanitizedData.message }] : []),
          ],
        }),
      });
    } else {
      // Use webhook delivery (existing behaviour)
      ghlResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: sanitizedData.name.split(" ")[0],
          last_name: sanitizedData.name.split(" ").slice(1).join(" ") || "",
          full_name: sanitizedData.name,
          name: sanitizedData.name,
          email: sanitizedData.email || undefined,
          phone: sanitizedData.phone || undefined,
          phone_number: sanitizedData.phone || undefined,
          contact_phone: sanitizedData.phone || undefined,
          source: webhookConfig.leadSource,
          customField: {
            suburb: sanitizedData.suburb,
            source_page: sanitizedData.sourcePage,
            lead_source: webhookConfig.leadSource,
            form_type: formType,
            message: sanitizedData.message,
            phone: sanitizedData.phone,
            phone_number: sanitizedData.phone,
            ...(leadData.fileUrls && leadData.fileUrls.length > 0
              ? {
                  file_urls: leadData.fileUrls.join(", "),
                  file_urls_html: leadData.fileUrls
                    .map(
                      (url) =>
                        `<img src="${url}" alt="Uploaded file" style="display:block;max-width:100%;width:600px;height:auto;border:0;outline:none;text-decoration:none;margin-bottom:10px;" />`
                    )
                    .join(""),
                }
              : {}),
          },
          tags: webhookConfig.tags,
        }),
      });
    }

    if (!ghlResponse.ok) {
      const errorText = await ghlResponse.text();
      // Log detailed error server-side only (no PII)
      console.error("GoHighLevel webhook error:", {
        leadId,
        status: ghlResponse.status,
        statusText: ghlResponse.statusText,
        error: errorText.substring(0, 200), // Truncate error
        formType,
      });
      // Return generic error to client
      return new Response(
        JSON.stringify({ error: "Failed to process your request. Please try again or contact support." }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.info(`Successfully processed lead:`, { leadId, formType });

    return new Response(
      JSON.stringify({ success: true, message: "Lead sent to CRM", formType }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: unknown) {
    // Log detailed error server-side only
    console.error("Error in send-to-ghl function:", error);
    // Return generic error to client
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request. Please try again." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);