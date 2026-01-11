import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Input validation schema with strict limits
const LeadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email format").max(255, "Email too long"),
  phone: z.string().trim().max(20, "Phone too long").regex(/^[\d\s\-+()]*$/, "Invalid phone format").optional().or(z.literal("")),
  suburb: z.string().trim().max(100, "Suburb too long").optional().or(z.literal("")),
  sourcePage: z.string().trim().max(500, "Source page too long").optional().or(z.literal("")),
});

// Simple in-memory rate limiting (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_MAX = 10; // Max requests per window
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return true;
  }

  record.count++;
  return false;
}

// Sanitize string to prevent injection
function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim();
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Rate limiting check
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("x-real-ip") || 
                     "unknown";
    
    if (isRateLimited(clientIP)) {
      console.warn(`Rate limit exceeded for IP: ${clientIP}`);
      return new Response(
        JSON.stringify({ error: "Too many requests. Please try again later." }),
        {
          status: 429,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const webhookUrl = Deno.env.get("GHL_WEBHOOK_URL");
    
    if (!webhookUrl) {
      console.error("GHL_WEBHOOK_URL not configured");
      return new Response(
        JSON.stringify({ error: "Service temporarily unavailable" }),
        {
          status: 500,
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

    // Validate with zod schema
    const parseResult = LeadSchema.safeParse(rawData);
    if (!parseResult.success) {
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

    // Sanitize all string inputs
    const sanitizedData = {
      name: sanitizeString(leadData.name),
      email: sanitizeString(leadData.email),
      phone: leadData.phone ? sanitizeString(leadData.phone) : "",
      suburb: leadData.suburb ? sanitizeString(leadData.suburb) : "",
      sourcePage: leadData.sourcePage ? sanitizeString(leadData.sourcePage) : "",
    };

    console.log("Sending lead to GoHighLevel:", {
      name: sanitizedData.name,
      email: sanitizedData.email,
      hasPhone: !!sanitizedData.phone,
      hasSuburb: !!sanitizedData.suburb,
      source: sanitizedData.sourcePage,
    });

    // Send to GoHighLevel webhook
    const ghlResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Standard GHL contact fields (use lowercase for better compatibility)
        first_name: sanitizedData.name.split(" ")[0],
        last_name: sanitizedData.name.split(" ").slice(1).join(" ") || "",
        full_name: sanitizedData.name,
        email: sanitizedData.email,
        phone: sanitizedData.phone,
        // Custom fields
        customField: {
          suburb: sanitizedData.suburb,
          source_page: sanitizedData.sourcePage,
          lead_source: "Website Brochure Download",
        },
        tags: ["Brochure Download", "Website Lead"],
      }),
    });

    if (!ghlResponse.ok) {
      const errorText = await ghlResponse.text();
      // Log detailed error server-side only
      console.error("GoHighLevel webhook error:", {
        status: ghlResponse.status,
        statusText: ghlResponse.statusText,
        error: errorText,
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

    console.log("Successfully sent lead to GoHighLevel");

    return new Response(
      JSON.stringify({ success: true, message: "Lead sent to CRM" }),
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
