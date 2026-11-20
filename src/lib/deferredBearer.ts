import { createMiddleware } from "@tanstack/react-start";

// Preserve the generated attacher's session and header behaviour, but import
// the client only when an RPC is actually called, not on every public visit.
export const deferredBearer = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
  },
);