import { useState, useEffect } from "react";
import { useNavigate } from "@/lib/router-compat";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearch } from "@tanstack/react-router";

export default function Auth() {
  const { user, signIn, signUp } = useAuth();
  const nav = useNavigate();
  const { next } = useSearch({ from: "/auth" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = "Admin Sign In | Tip Top Blinds";
    if (user) nav(next, { replace: true });
  }, [user, nav, next]);

  const handle = async (mode: "in" | "up") => {
    if (!email || !password) return;
    setBusy(true);
    const { error } = mode === "in" ? await signIn(email, password) : await signUp(email, password, next);
    setBusy(false);
    if (error) {
      toast.error(error);
    } else if (mode === "up") {
      toast.success("Account created. Check your email to confirm, then sign in.");
    } else {
      toast.success("Signed in");
      nav(next);
    }
  };

  return (
    <Layout>
      <section className="min-h-[70vh] flex items-center justify-center py-20">
        <div className="w-full max-w-md px-6">
          <h1 className="heading-section mb-8 text-center">Admin Access</h1>
          <Tabs defaultValue="in">
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="in">Sign In</TabsTrigger>
              <TabsTrigger value="up">Sign Up</TabsTrigger>
            </TabsList>
            {(["in", "up"] as const).map((m) => (
              <TabsContent key={m} value={m} className="space-y-4 mt-6">
                <div>
                  <Label>Email</Label>
                  <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                  <Label>Password</Label>
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button className="w-full" disabled={busy} onClick={() => handle(m)}>
                  {busy ? "..." : m === "in" ? "Sign In" : "Create Account"}
                </Button>
              </TabsContent>
            ))}
          </Tabs>
          <p className="text-xs text-muted-foreground text-center mt-6">
            New accounts need to be granted admin access before they can publish posts.
          </p>
        </div>
      </section>
    </Layout>
  );
}
