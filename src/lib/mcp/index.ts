import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listProductRanges from "./tools/list-product-ranges";

const projectRef = import.meta.env['VITE_SUPABASE_PROJECT_ID'] ?? "project-ref-unset";
export default defineMcp({
  name: "tiptop-blinds",
  title: "Tiptop Blinds",
  version: "0.1.0",
  instructions: "Discover Tip Top Blinds public product ranges and existing product pages. These tools do not access enquiries, customer records or unpublished content, and cannot submit forms or publish posts.",
  auth: auth.oauth.issuer({ issuer: `https://${projectRef}.supabase.co/auth/v1`, acceptedAudiences: "authenticated" }),
  tools: [listProductRanges],
});