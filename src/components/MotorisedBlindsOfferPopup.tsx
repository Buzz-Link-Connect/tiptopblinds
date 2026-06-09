import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, ArrowRight, Clock } from "lucide-react";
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
import promoImage from "@/assets/eofy-offer.png";

const LANDING_PAGE_URL = "https://eofy.tiptopblinds.com.au/";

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

const STORAGE_KEY = "motorised_blinds_offer_popup_shown";
const COOLDOWN_HOURS = 1;
const COOLDOWN_MS = COOLDOWN_HOURS * 60 * 60 * 1000; // 1 hour in milliseconds

const getEndOfOffer = () => {
  return new Date(2026, 5, 30, 23, 59, 59); // June 30, 2026 (EOFY)
};

const calculateTimeLeft = () => {
  const endDate = getEndOfOffer();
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

interface MotorisedBlindsOfferPopupProps {
  triggerDelay?: number;
  showOnLoad?: boolean;
  alwaysShow?: boolean;
  externalOpen?: boolean;
  onExternalOpenChange?: (open: boolean) => void;
}

const MotorisedBlindsOfferPopup = ({
  triggerDelay = 5000,
  showOnLoad = true,
  alwaysShow = false,
  externalOpen,
  onExternalOpenChange,
}: MotorisedBlindsOfferPopupProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (externalOpen) {
      setIsOpen(true);
      onExternalOpenChange?.(false);
    }
  }, [externalOpen, onExternalOpenChange]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const { toast } = useToast();
  const navigate = useNavigate();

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

    // Check cooldown: allow showing if no timestamp exists or if cooldown has expired
    const lastShownTimestamp = localStorage.getItem(STORAGE_KEY);
    if (lastShownTimestamp) {
      const lastShown = parseInt(lastShownTimestamp, 10);
      const now = Date.now();
      const timeSinceLastShown = now - lastShown;
      
      if (timeSinceLastShown < COOLDOWN_MS) {
        // Still in cooldown period, don't show
        return;
      }
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
      // Store current timestamp when popup is shown
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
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
        suburb: "",
        source_page: "Motorised Roller Blinds 40% Off Offer Popup",
      });

      if (error) throw error;

      supabase.functions
        .invoke("send-to-ghl", {
          body: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            suburb: "",
            sourcePage: "Motorised Roller Blinds - 40% Off Offer",
            formType: "motorised_blinds_offer",
            website: (document.getElementById("motorised-website") as HTMLInputElement)?.value || "",
            company: (document.getElementById("motorised-company") as HTMLInputElement)?.value || "",
          },
        })
        .catch(console.error);

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'motorised_blinds_offer',
        form_location: window.location.pathname,
      });

      toast({
        title: "Thank you!",
        description: "We'll be in touch shortly about your motorised roller blinds quote.",
      });

      form.reset();
      setIsOpen(false);
      navigate("/thank-you/motorised-blinds-offer");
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
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 z-20 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
                aria-label="Close popup"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>

              <div className="flex flex-col md:grid md:grid-cols-2 gap-0">
                <div className="relative bg-muted flex items-center justify-center overflow-hidden">
                  <motion.img
                    src={promoImage}
                    alt="40% Off Motorised Roller Blinds - Limited Time Offer"
                    className="w-full h-auto object-contain max-h-[35vh] md:max-h-none"
                    initial={{ scale: 1.15, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </div>

                <div className="p-5 md:p-8 bg-card flex flex-col justify-center">
                  <DialogHeader className="mb-2 md:mb-3">
                    <span className="inline-block px-3 py-1 bg-destructive/10 text-destructive text-[10px] md:text-xs font-medium uppercase tracking-wider rounded-full mb-2 w-fit">
                      Limited Time Offer
                    </span>
                    <DialogTitle className="font-serif text-lg md:text-2xl text-foreground mb-1">
                      40% Off Motorised Roller Blinds
                    </DialogTitle>
                    <p className="text-muted-foreground text-xs md:text-sm">
                      Battery-operated motorised roller blinds with remote control. No electrician, no hardwiring, no drilling required.
                    </p>
                  </DialogHeader>

                  <div className="bg-destructive/10 rounded-lg p-2.5 md:p-3 mb-3 md:mb-4">
                    <div className="flex items-center justify-center gap-2 mb-1.5 md:mb-2">
                      <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-destructive" />
                      <span className="text-[9px] md:text-[10px] font-medium uppercase tracking-wider text-destructive">
                        Offer Ends 30 April
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-1 md:gap-1.5 text-center">
                      {[
                        { value: timeLeft.days, label: "Days" },
                        { value: timeLeft.hours.toString().padStart(2, "0"), label: "Hours" },
                        { value: timeLeft.minutes.toString().padStart(2, "0"), label: "Mins" },
                        { value: timeLeft.seconds.toString().padStart(2, "0"), label: "Secs" },
                      ].map((item) => (
                        <div key={item.label} className="bg-destructive rounded-md py-1 md:py-1.5 px-1">
                          <span className="block text-sm md:text-lg font-bold text-destructive-foreground">
                            {item.value}
                          </span>
                          <span className="text-[8px] md:text-[9px] uppercase text-destructive-foreground/80">
                            {item.label}
                          </span>
                        </div>
                      ))}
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
                              <Input placeholder="Your name" {...field} disabled={isSubmitting} className="h-9" />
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
                              <Input type="email" placeholder="your@email.com" {...field} disabled={isSubmitting} className="h-9" />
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
                              <Input type="tel" placeholder="0412 345 678" {...field} disabled={isSubmitting} className="h-9" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" variant="premium" className="w-full h-10 text-sm mt-1" disabled={isSubmitting}>
                        {isSubmitting ? "Processing..." : (
                          <>
                            Claim Your 40% Discount
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
                        <input type="text" id="motorised-website" name="website" tabIndex={-1} autoComplete="off" />
                        <input type="text" id="motorised-company" name="company" tabIndex={-1} autoComplete="off" />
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

                  <p className="text-[8px] md:text-[9px] text-muted-foreground text-center mt-3">
                    *Terms & conditions apply. Battery-operated motorised roller blinds only. Offer ends 30 April 2026.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default MotorisedBlindsOfferPopup;
