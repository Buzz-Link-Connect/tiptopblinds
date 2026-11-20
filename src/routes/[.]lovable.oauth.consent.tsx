import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => ({ authorization_id: typeof s.authorization_id === "string" ? s.authorization_id : "" }),
  head: () => ({ meta: [
    { title: "Connect Your Account | Tiptop Blinds" },
    { name: "description", content: "Review and approve an agent connection to Tip Top Blinds." },
    { property: "og:title", content: "Connect Your Account | Tiptop Blinds" },
    { property: "og:description", content: "Review and approve an agent connection to Tiptop Blinds." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, follow" },
  ] }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("This connection link is missing its request ID. Start the connection again.");
    const { supabase } = await import("@/integrations/supabase/client");
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (!data.session) throw redirect({ to: "/auth", search: { next: location.pathname + location.searchStr + location.hash } });
  },
  loader: async ({ location }) => {
    const { supabase } = await import("@/integrations/supabase/client");
    const id = new URLSearchParams(location.searchStr).get("authorization_id");
    if (!id) throw new Error("Start the connection again.");
    const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(id);
    if (error) throw error;
    if (!data) throw new Error("This request is no longer available. Start the connection again.");
    if ("redirect_url" in data && data.redirect_url) throw redirect({ href: data.redirect_url });
    const { data: session } = await supabase.auth.getSession();
    return { details: data, email: session.session?.user.email };
  },
  pendingComponent: () => <main className="container mx-auto px-6 py-20">Loading connection request…</main>,
  errorComponent: () => <main className="container mx-auto px-6 py-20"><h1 className="heading-section">Connection unavailable</h1><p className="text-body mt-4">This request may have expired or could not be loaded. Return to your assistant and start the connection again.</p></main>,
  component: Consent,
});

function Consent() {
  const { details, email } = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const name = "client" in details ? details.client.name : "your assistant";
  const uri = "client" in details ? details.redirect_uri : "";
  const scopes = "scope" in details ? details.scope.split(" ").filter(Boolean) : [];

  async function decide(approve: boolean) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const result = approve ? await supabase.auth.oauth.approveAuthorization(authorization_id) : await supabase.auth.oauth.denyAuthorization(authorization_id);
      if (result.error) throw result.error;
      if (!result.data?.redirect_url) throw new Error("No return address was provided.");
      window.location.assign(result.data.redirect_url);
    } catch {
      setError("Your choice could not be saved. Please try again.");
      setBusy(false);
    }
  }

  return <main className="container mx-auto max-w-2xl px-6 py-20">
    <h1 className="heading-section">Connect {name} to Tip Top Blinds</h1>
    <p className="text-body mt-6">Signed in as {email}</p>
    <p className="text-body mt-4">This lets {name} use this app as you.</p>
    {uri && <p className="text-body mt-4 break-all">Return address: {uri}</p>}
    <ul className="text-body mt-4 list-disc pl-6">{scopes.map(scope => <li key={scope}>{scope === "email" ? "Share your email address" : scope === "profile" ? "Share your basic profile" : scope === "openid" ? "Confirm your identity" : `Additional permission requested: ${scope}`}</li>)}</ul>
    <p className="text-body mt-4">Find public product ranges and product page links. No access to enquiries, customer records or unpublished posts.</p>
    <p className="text-body mt-4">This does not bypass this app’s permissions.</p>
    {error && <p role="alert" className="text-body mt-4">{error}</p>}
    <div className="flex flex-wrap gap-4 mt-8">
      <Button disabled={busy} onClick={() => decide(true)}>Approve connection</Button>
      <Button variant="outline" disabled={busy} onClick={() => decide(false)}>Cancel connection</Button>
      <Button variant="ghost" disabled={busy} onClick={async () => { const { supabase } = await import("@/integrations/supabase/client"); await supabase.auth.signOut(); window.location.reload(); }}>Switch account</Button>
    </div>
  </main>;
}