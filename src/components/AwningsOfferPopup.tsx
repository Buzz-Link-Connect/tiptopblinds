import { useState, useEffect } from "react";
import { X, Sun, ArrowRight } from "lucide-react";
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

const AwningsOfferPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    // Check if popup has been shown before
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    if (hasBeenShown) return;

    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsOpen(true);
      localStorage.setItem(STORAGE_KEY, "true");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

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
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden border-0 bg-transparent shadow-none">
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

              {/* Header with gradient */}
              <div className="relative bg-gradient-to-br from-primary via-primary to-charcoal p-8 text-primary-foreground">
                <div className="absolute top-4 left-4">
                  <Sun className="w-10 h-10 text-accent opacity-80" />
                </div>
                <div className="text-center pt-6">
                  <span className="inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-xs font-medium uppercase tracking-wider rounded-full mb-3">
                    Limited Time Offer
                  </span>
                  <DialogHeader>
                    <DialogTitle className="font-serif text-3xl md:text-4xl text-primary-foreground mb-2">
                      Folding Arm Awnings
                    </DialogTitle>
                  </DialogHeader>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <span className="text-lg opacity-80">Save up to</span>
                    <span className="text-4xl md:text-5xl font-bold text-accent">
                      $1,000
                    </span>
                  </div>
                  <p className="mt-3 text-sm opacity-90">
                    Transform your outdoor space with premium awnings
                  </p>
                </div>
              </div>

              {/* Form section */}
              <div className="p-6 bg-card">
                <p className="text-center text-muted-foreground text-sm mb-4">
                  Get your free measure & quote today
                </p>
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
                              className="h-11"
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
                              className="h-11"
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
                              className="h-11"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      variant="premium"
                      className="w-full h-12 text-base mt-2"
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
                    <p className="text-xs text-muted-foreground text-center pt-2">
                      No obligation • Free measure & quote
                    </p>
                  </form>
                </Form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default AwningsOfferPopup;
