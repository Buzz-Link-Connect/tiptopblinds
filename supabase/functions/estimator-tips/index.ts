import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { products, rooms, propertyType, motorisation, priorities, totalLow, totalHigh } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const systemPrompt = `You are a friendly, expert window furnishing consultant for Tip Top Blinds in Melbourne, Australia. 
Given a customer's estimate details, provide 3-4 short, personalised tips that are genuinely helpful.
Each tip should be 1-2 sentences max. Focus on:
- Product-specific advice (care, best use cases, seasonal benefits)
- Room-specific recommendations based on their rooms
- Budget-smart suggestions relevant to their price range
- Motorisation benefits if they selected it, or gentle nudge if they didn't
- Energy efficiency or privacy tips relevant to their property type

Be warm, conversational, and avoid being salesy. Use Australian English spelling.
Return ONLY a JSON array of objects with "title" (3-5 words) and "tip" (1-2 sentences) fields. No markdown.`;

    const userPrompt = `Customer estimate details:
- Products: ${products?.join(', ') || 'Not specified'}
- Rooms: ${rooms?.join(', ') || 'Not specified'}
- Property type: ${propertyType || 'Not specified'}
- Motorisation: ${motorisation || 'Not specified'}
- Priorities: ${priorities?.join(', ') || 'Not specified'}
- Budget range: $${totalLow} – $${totalHigh}

Provide 3-4 personalised tips.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited" }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      return new Response(JSON.stringify({ tips: [] }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "[]";
    
    // Parse the JSON from the response, handling potential markdown wrapping
    let tips;
    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      tips = JSON.parse(cleaned);
    } catch {
      tips = [];
    }

    return new Response(JSON.stringify({ tips }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("estimator-tips error:", e);
    return new Response(JSON.stringify({ tips: [] }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
