import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface LeadData {
  name: string;
  email: string;
  phone?: string;
  suburb?: string;
  sourcePage?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const webhookUrl = Deno.env.get("GHL_WEBHOOK_URL");
    
    if (!webhookUrl) {
      console.error("GHL_WEBHOOK_URL not configured");
      return new Response(
        JSON.stringify({ error: "Webhook not configured" }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const leadData: LeadData = await req.json();

    // Validate required fields
    if (!leadData.name || !leadData.email) {
      return new Response(
        JSON.stringify({ error: "Name and email are required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.log("Sending lead to GoHighLevel:", {
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      suburb: leadData.suburb,
      source: leadData.sourcePage,
    });

    // Send to GoHighLevel webhook
    const ghlResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Standard GHL contact fields (use lowercase for better compatibility)
        first_name: leadData.name.split(" ")[0],
        last_name: leadData.name.split(" ").slice(1).join(" ") || "",
        full_name: leadData.name,
        email: leadData.email,
        phone: leadData.phone || "",
        // Custom fields
        customField: {
          suburb: leadData.suburb || "",
          source_page: leadData.sourcePage || "",
          lead_source: "Website Brochure Download",
        },
        tags: ["Brochure Download", "Website Lead"],
      }),
    });

    if (!ghlResponse.ok) {
      const errorText = await ghlResponse.text();
      console.error("GoHighLevel webhook error:", errorText);
      return new Response(
        JSON.stringify({ error: "Failed to send to CRM", details: errorText }),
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
  } catch (error: any) {
    console.error("Error in send-to-ghl function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
