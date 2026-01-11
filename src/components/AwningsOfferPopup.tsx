import { useState, useEffect } from "react";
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
import awningsPromoImage from "@/assets/awnings-offer-promo.png";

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
  triggerDelay?: number; // Delay in ms, default 5000
  showOnLoad?: boolean; // If false, won't auto-trigger (for pages where it should show immediately)
}

const AwningsOfferPopup = ({ triggerDelay = 5000, showOnLoad = true }: AwningsOfferPopupProps) => {
  const [isOpen, setIsOpen] = useState(false);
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

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!showOnLoad) return;

    // Check if popup has been shown before
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    if (hasBeenShown) return;

    // Show popup after delay
    const timer = setTimeout(() => {
      setIsOpen(true);
      localStorage.setItem(STORAGE_KEY, "true");
    }, triggerDelay);

    return () => clearTimeout(timer);
  }, [triggerDelay, showOnLoad]);

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);

    try {
      // Save to database
      const { error } = await supabase.from("brochure_leads").insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        suburb: null,
        source_page: "Awnings Offer Popup",
      });

      if (error) throw error;

      // Send to GoHighLevel CRM
      supabase.functions
        .invoke("send-to-ghl", {
          body: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            suburb: null,
            sourcePage: "Awnings Offer Popup - $1000 Off",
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

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-4xl p-0 overflow-hidden border-0 bg-transparent shadow-none">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative bg-card rounded-lg overflow-hidden shadow-2xl"
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>

              <div className="grid md:grid-cols-2 gap-0">
                {/* Image side */}
                <div className="relative">
                  <img 
                    src={awningsPromoImage} 
                    alt="Folding Arm Awnings - Up to $1000 Off" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Form side */}
                <div className="p-6 md:p-8 bg-card flex flex-col justify-center">
                  <DialogHeader className="mb-4">
                    <span className="inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-medium uppercase tracking-wider rounded-full mb-3 w-fit">
                      Limited Time Offer
                    </span>
                    <DialogTitle className="font-serif text-2xl md:text-3xl text-foreground mb-2">
                      Claim Your Free Extras
                    </DialogTitle>
                    <p className="text-muted-foreground text-sm">
                      Get a free measure & quote for Folding Arm Awnings
                    </p>
                  </DialogHeader>

                  {/* Countdown Timer */}
                  <div className="bg-primary/10 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-xs font-medium uppercase tracking-wider text-primary">
                        Offer Ends In
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-primary rounded-md p-2">
                        <span className="block text-xl md:text-2xl font-bold text-primary-foreground">
                          {timeLeft.days}
                        </span>
                        <span className="text-[10px] uppercase text-primary-foreground/80">Days</span>
                      </div>
                      <div className="bg-primary rounded-md p-2">
                        <span className="block text-xl md:text-2xl font-bold text-primary-foreground">
                          {timeLeft.hours.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[10px] uppercase text-primary-foreground/80">Hours</span>
                      </div>
                      <div className="bg-primary rounded-md p-2">
                        <span className="block text-xl md:text-2xl font-bold text-primary-foreground">
                          {timeLeft.minutes.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[10px] uppercase text-primary-foreground/80">Mins</span>
                      </div>
                      <div className="bg-primary rounded-md p-2">
                        <span className="block text-xl md:text-2xl font-bold text-primary-foreground">
                          {timeLeft.seconds.toString().padStart(2, '0')}
                        </span>
                        <span className="text-[10px] uppercase text-primary-foreground/80">Secs</span>
                      </div>
                    </div>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm">Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your name"
                                {...field}
                                disabled={isSubmitting}
                                className="h-10"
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
                            <FormLabel className="text-sm">Email</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="your@email.com"
                                {...field}
                                disabled={isSubmitting}
                                className="h-10"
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
                            <FormLabel className="text-sm">Phone</FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                placeholder="0412 345 678"
                                {...field}
                                disabled={isSubmitting}
                                className="h-10"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        variant="premium"
                        className="w-full h-11 text-base mt-2"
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
                      <p className="text-xs text-muted-foreground text-center pt-1">
                        No obligation • Free measure & quote
                      </p>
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
