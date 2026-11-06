import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { HUBS } from "@/data/categoryHubs";

export default defineTool({
  name: "list_product_ranges",
  title: "Find product ranges",
  description: "Find Tip Top Blinds public product ranges and product page links, optionally by range.",
  inputSchema: { range: z.enum(["indoor", "outdoor", "motorisation", "roof-systems", "custom-solutions"]).optional().describe("Limit results to a product range; omit to list all ranges.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ range }) => {
    const ranges = (range ? [HUBS[range]] : Object.values(HUBS)).map(hub => ({
      name: hub.content.label, url: `https://tiptopblinds.com.au${hub.path}`,
      products: hub.content.links.map(link => ({ name: link.name, description: link.blurb, url: `https://tiptopblinds.com.au${link.to}` })),
    }));
    return { content: [{ type: "text", text: ranges.map(h => `${h.name}: ${h.url}\n${h.products.map(p => `${p.name}: ${p.description} ${p.url}`).join("\n")}`).join("\n\n") }], structuredContent: { ranges } };
  },
});