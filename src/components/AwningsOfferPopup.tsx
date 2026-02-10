import { useState, useEffect } from "react";
import { X, ArrowRight, Clock, Check } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(100, { message: "Name must be less than 100 characters" }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address" })
    .max(255, { message: "Email must be less than 255 characters" }),
  phone: z
    .string()
    .trim()
    .min(1, { message: "Phone number is required" })
    .max(20, { message: "Phone number must be less than 20 characters" })
    .regex(/^[\d\s\-+()]+$/, { message: "Please enter a valid phone number" }),
});

type LeadFormData = z.infer<typeof leadSchema>;

const STORAGE_KEY = "awnings_offer_popup_shown";

// Calculate end of current month for countdown
const getEndOfMonth = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
};

const calculateTimeLeft = () => {
  const endDate = getEndOfMonth();
  const now = new Date();
  const difference = endDate.getTime() - now.getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

interface AwningsOfferPopupProps {
  triggerDelay?: number;
  showOnLoad?: boolean;
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
}

const AwningsOfferPopup = ({ triggerDelay = 5000, showOnLoad = true, externalOpen, onExternalOpenChange }: AwningsOfferPopupProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Sync with external open state
  useEffect(() => {
    if (externalOpen) {
      setIsOpen(true);
      onExternalOpenChange?.(false);
    }
  }, [externalOpen, onExternalOpenChange]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const { toast } = useToast();

  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!showOnLoad) return;
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    if (hasBeenShown) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      localStorage.setItem(STORAGE_KEY, "true");
    }, triggerDelay);

    return () => clearTimeout(timer);
  }, [triggerDelay, showOnLoad]);

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("brochure_leads").insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        suburb: null,
        source_page: "Awnings Offer Popup",
      });

      if (error) throw error;

      supabase.functions
        .invoke("send-to-ghl", {
          body: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            suburb: null,
            sourcePage: "Awnings Offer Popup - $1000 Off",
            formType: "awnings_offer",
            // Honeypot fields
            website: (document.getElementById("awnings-website") as HTMLInputElement)?.value || "",
            company: (document.getElementById("awnings-company") as HTMLInputElement)?.value || "",
          },
        })
        .catch(console.error);

      toast({
        title: "Thank you!",
        description: "We'll be in touch shortly about your awnings quote.",
      });

      form.reset();
      setIsOpen(false);
    } catch (error) {
      console.error("Error saving lead:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const freeExtras = [
    "Free Motor",
    "Free Wind & Rain Sensor", 
    "Free Electrical Works",
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-[95vw] sm:max-w-4xl max-h-[90vh] p-0 overflow-hidden border-0 bg-transparent shadow-none">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative bg-card rounded-lg overflow-hidden shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 z-20 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                aria-label="Close popup"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>

              <div className="flex flex-col md:grid md:grid-cols-2 gap-0">
                {/* Promotional content side */}
                <div className="relative bg-gradient-to-br from-secondary via-card to-secondary p-6 md:p-10 flex flex-col justify-center">
                  {/* Decorative stripes pattern */}
                  <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
                    <div className="w-full h-full bg-repeating-linear-gradient" style={{
                      background: 'repeating-linear-gradient(45deg, hsl(var(--primary)), hsl(var(--primary)) 4px, transparent 4px, transparent 12px)'
                    }} />
                  </div>

                  <div className="relative z-10">
                    <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-muted-foreground mb-2 block">
                      Beat The Heat
                    </span>
                    
                    <h3 className="font-serif text-base md:text-lg text-muted-foreground mb-1">
                      Get Up To
                    </h3>
                    
                    <div className="mb-2">
                      <span className="font-serif text-4xl md:text-6xl font-bold text-primary">
                        $1,000
                      </span>
                      <span className="font-serif text-2xl md:text-4xl font-bold text-primary ml-2">
                        OFF
                      </span>
                    </div>
                    
                    <h2 className="font-serif text-xl md:text-3xl font-medium text-foreground mb-4 md:mb-6">
                      Folding Arm Awnings
                    </h2>

                    <div className="bg-background/60 rounded-lg p-4 md:p-5 mb-3 md:mb-4">
                      <p className="text-[10px] md:text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2 md:mb-3">
                        For a limited time, we are giving away:
                      </p>
                      <ul className="space-y-1.5 md:space-y-2">
                        {freeExtras.map((extra) => (
                          <li key={extra} className="flex items-center gap-2">
                            <span className="flex-shrink-0 w-4 h-4 md:w-5 md:h-5 rounded-full bg-accent/20 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-accent" />
                            </span>
                            <span className="font-medium text-sm md:text-base text-foreground">{extra}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-[10px] md:text-xs text-muted-foreground text-center">
                      For all Folding Arm Awnings • Valued at up to $1,000
                    </p>
                  </div>
                </div>

                {/* Form side */}
                <div className="p-5 md:p-8 bg-card flex flex-col justify-center">
                  <DialogHeader className="mb-2 md:mb-3">
                    <span className="inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-[10px] md:text-xs font-medium uppercase tracking-wider rounded-full mb-2 w-fit">
                      Limited Time Offer
                    </span>
                    <DialogTitle className="font-serif text-lg md:text-2xl text-foreground mb-1">
                      Claim Your Free Extras
                    </DialogTitle>
                    <p className="text-muted-foreground text-xs md:text-sm">
                      Get a free measure & quote today
                    </p>
                  </DialogHeader>

                  {/* Countdown Timer */}
                  <div className="bg-primary/10 rounded-lg p-2.5 md:p-3 mb-3 md:mb-4">
                    <div className="flex items-center justify-center gap-2 mb-1.5 md:mb-2">
                      <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-primary" />
                      <span className="text-[9px] md:text-[10px] font-medium uppercase tracking-wider text-primary">
                        Offer Ends In
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1 md:gap-1.5 text-center">
                      <div className="bg-primary rounded-md py-1 md:py-1.5 px-1">
                        <span className="block text-sm md:text-lg font-bold text-primary-foreground">
                          {timeLeft.days}
                        </span>
                        <span className="text-[8px] md:text-[9px] uppercase text-primary-foreground/80">Days</span>
                      </div>
                      <div className="bg-primary rounded-md py-1 md:py-1.5 px-1">
                        <span className="block text-sm md:text-lg font-bold text-primary-foreground">
                          {timeLeft.hours.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[8px] md:text-[9px] uppercase text-primary-foreground/80">Hours</span>
                      </div>
                      <div className="bg-primary rounded-md py-1 md:py-1.5 px-1">
                        <span className="block text-sm md:text-lg font-bold text-primary-foreground">
                          {timeLeft.minutes.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[8px] md:text-[9px] uppercase text-primary-foreground/80">Mins</span>
                      </div>
                      <div className="bg-primary rounded-md py-1 md:py-1.5 px-1">
                        <span className="block text-sm md:text-lg font-bold text-primary-foreground">
                          {timeLeft.seconds.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[8px] md:text-[9px] uppercase text-primary-foreground/80">Secs</span>
                      </div>
                    </div>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs">Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your name"
                                {...field}
                                disabled={isSubmitting}
                                className="h-9"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs">Email</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="your@email.com"
                                {...field}
                                disabled={isSubmitting}
                                className="h-9"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs">Phone</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="0412 345 678"
                                {...field}
                                disabled={isSubmitting}
                                className="h-9"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        variant="premium"
                        className="w-full h-10 text-sm mt-1"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          "Processing..."
                        ) : (
                          <>
                            Claim Your Discount
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                      {/* Honeypot fields - hidden from users, filled by bots */}
                      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
                        <input type="text" id="awnings-website" name="website" tabIndex={-1} autoComplete="off" />
                        <input type="text" id="awnings-company" name="company" tabIndex={-1} autoComplete="off" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="w-full text-[10px] md:text-xs text-muted-foreground hover:text-foreground transition-colors pt-1"
                      >
                        No thanks, I'll continue browsing
                      </button>
                    </form>
                  </Form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default AwningsOfferPopup;
