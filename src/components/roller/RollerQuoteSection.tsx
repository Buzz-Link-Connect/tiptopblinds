import { useEffect, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { sendToGhl } from "@/lib/sendToGhl";
import { ROLLER_TYPES, WINDOW_COUNTS, rollerQuoteMissing, submitRollerQuote, type RollerQuoteValues } from "@/lib/rollerQuote";

const EMPTY: RollerQuoteValues = { name: "", phone: "", email: "", suburb: "", rollerType: "", windows: "", message: "" };
const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

const RollerQuoteSection = () => {
  const [form, setForm] = useState<RollerQuoteValues>(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const showQuote = () => {
      if (window.location.hash !== "#roller-quote") return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        document.getElementById("roller-quote")?.scrollIntoView({ behavior: "instant", block: "start" });
      }, 250);
    };
    showQuote();
    window.addEventListener("hashchange", showQuote);
    return () => { clearTimeout(timer); window.removeEventListener("hashchange", showQuote); };
  }, []);
  const set = (k: keyof RollerQuoteValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rollerQuoteMissing(form)) {
      toast({ title: "Required fields missing", description: "Please enter your name, phone, email and suburb.", variant: "destructive" });
      return;
    }
    if (!/^[\d\s\-+()]{8,20}$/.test(form.phone.trim())) {
      toast({ title: "Invalid phone number", description: "Please enter a valid phone number.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await submitRollerQuote({
        ...form,
        website: (document.getElementById("roller-quote-website") as HTMLInputElement | null)?.value || "",
        company: (document.getElementById("roller-quote-company") as HTMLInputElement | null)?.value || "",
      }, window.location.pathname, sendToGhl);
      if (error) console.error("GHL sync error:", error);
      setIsSuccess(true);
      setTimeout(() => {
        setForm(EMPTY);
        setIsSuccess(false);
        navigate("/thank-you/callback");
      }, 1200);
    } catch (err) {
      console.error("Roller quote error:", err);
      toast({ title: "Something went wrong", description: "Please try again or call us directly.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="roller-quote" className="section-padding bg-secondary/30 scroll-mt-44 md:scroll-mt-64">
      <div className="container mx-auto px-6 lg:px-8 max-w-2xl">
        <div className="text-center mb-8">
          <span className="label-uppercase block mb-3">Free Measure & Quote</span>
          <h2 className="heading-section text-foreground">Get Roller Blind Pricing</h2>
        </div>
        {isSuccess ? (
          <div className="py-8 text-center" role="status">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">We'll Call You Soon!</h3>
            <p className="text-muted-foreground">One of our friendly team members will be in touch shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="roller-quote-name">Your Name <span className="text-destructive">*</span></Label>
              <Input id="roller-quote-name" value={form.name} onChange={set("name")} maxLength={100} required autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roller-quote-phone">Phone Number <span className="text-destructive">*</span></Label>
              <Input id="roller-quote-phone" type="tel" value={form.phone} onChange={set("phone")} maxLength={20} required autoComplete="tel" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roller-quote-email">Email <span className="text-destructive">*</span></Label>
              <Input id="roller-quote-email" type="email" value={form.email} onChange={set("email")} maxLength={255} required autoComplete="email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roller-quote-suburb">Suburb <span className="text-destructive">*</span></Label>
              <Input id="roller-quote-suburb" value={form.suburb} onChange={set("suburb")} maxLength={100} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roller-quote-type">Which roller blinds?</Label>
              <select id="roller-quote-type" className={selectClass} value={form.rollerType} onChange={set("rollerType")}>
                <option value="">Choose an option</option>
                {ROLLER_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="roller-quote-windows">Number of windows</Label>
              <select id="roller-quote-windows" className={selectClass} value={form.windows} onChange={set("windows")}>
                <option value="">Choose an option</option>
                {WINDOW_COUNTS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="roller-quote-message">Message <span className="text-muted-foreground text-sm">(Optional)</span></Label>
              <Textarea id="roller-quote-message" value={form.message} onChange={set("message")} rows={3} maxLength={500} />
            </div>
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <input type="text" id="roller-quote-website" name="website" tabIndex={-1} autoComplete="off" />
              <input type="text" id="roller-quote-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <Button type="submit" size="xl" className="w-full sm:col-span-2" disabled={isSubmitting}>
              {isSubmitting ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Sending...</>) : "Get Roller Blind Pricing"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
};

export default RollerQuoteSection;
