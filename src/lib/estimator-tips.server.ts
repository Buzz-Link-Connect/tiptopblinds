export type EstimatorTipsInput = {
  products?: string[];
  rooms?: string[];
  propertyType?: string;
  motorisation?: string;
  priorities?: string[];
  totalLow?: number;
  totalHigh?: number;
};

export type Tip = { title: string; tip: string };

export async function generateEstimatorTips(
  input: EstimatorTipsInput,
): Promise<{ tips: Tip[]; error?: string }> {
  const { products, rooms, propertyType, motorisation, priorities, totalLow, totalHigh } = input;

  const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
  if (!LOVABLE_API_KEY) {
    console.error("LOVABLE_API_KEY not configured");
    return { tips: [] };
  }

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
- Products: ${products?.join(", ") || "Not specified"}
- Rooms: ${rooms?.join(", ") || "Not specified"}
- Property type: ${propertyType || "Not specified"}
- Motorisation: ${motorisation || "Not specified"}
- Priorities: ${priorities?.join(", ") || "Not specified"}
- Budget range: $${totalLow} – $${totalHigh}

Provide 3-4 personalised tips.`;

  try {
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
        return { tips: [], error: "Rate limited" };
      }
      console.error("AI gateway error:", response.status, (await response.text()).slice(0, 200));
      return { tips: [] };
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "[]";

    try {
      const cleaned = content
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      const parsed = JSON.parse(cleaned);
      return { tips: Array.isArray(parsed) ? parsed : [] };
    } catch {
      return { tips: [] };
    }
  } catch (e) {
    console.error("estimator-tips error:", e);
    return { tips: [] };
  }
}

// Caps paid advice calls per visitor; fails closed if the limiter is unavailable.
export async function isTipsRateLimited(ip: string): Promise<boolean> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data } = await supabaseAdmin.rpc("check_rate_limit", {
      p_ip_address: ip, p_endpoint: "estimator-tips", p_max_requests: 5, p_window_seconds: 600,
    });
    const row = Array.isArray(data) ? data[0] : data;
    return !!row?.is_limited;
  } catch {
    return true;
  }
}
