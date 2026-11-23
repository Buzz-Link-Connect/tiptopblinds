import { useState, useEffect, useCallback } from "react";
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
import { submitBrochureLead } from "@/lib/guestSubmissions.functions";
import { motion, AnimatePresence } from "framer-motion";
import promoImage from "@/assets/zipscreen-autumn-offer.jpg";
import { sendToGhl } from "@/lib/sendToGhl";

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

const STORAGE_KEY = "exit_intent_popup_shown";

const ExitIntentPopup = () => {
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

  const handleMouseLeave = useCallback((e: MouseEvent) => {
    // Check if popup has been shown before
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    if (hasBeenShown) return;

    // Trigger only when mouse moves to the top of the page (exit intent)
    if (e.clientY <= 10) {
      setIsOpen(true);
      localStorage.setItem(STORAGE_KEY, "true");
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [handleMouseLeave]);

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);

    try {
      // Save to database
      const { error } = await submitBrochureLead({ data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        suburb: "",
        source_page: "Exit Intent - Zipscreen Autumn Offer",
      } }).then(() => ({ error: null as unknown }), (e: unknown) => ({ error: e }));

      if (error) throw error;

      // Send to GoHighLevel CRM
      sendToGhl({
            name: data.name,
            email: data.email,
            phone: data.phone,
            suburb: "",
            sourcePage: "Exit Intent - Zipscreen Autumn Offer",
            formType: "exit_intent_zipscreen",
            // Honeypot fields
            website: (document.getElementById("exit-website") as HTMLInputElement)?.value || "",
            company: (document.getElementById("exit-company") as HTMLInputElement)?.value || "",
      }).catch(console.error);

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'exit_intent_zipscreen',
        form_location: window.location.pathname,
      });

      toast({
        title: "Thank you!",
        description: "We'll be in touch shortly about your Zipscreen Blinds quote.",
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
                {/* Promo image side */}
                <div className="relative bg-muted flex items-center justify-center overflow-hidden">
                  <motion.img
                    src={promoImage}
                    alt="Save $1,000 on Zipscreen Blinds - Autumn Offer"
                    className="w-full h-auto object-contain max-h-[35vh] md:max-h-none"
                    initial={{ scale: 1.15, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </div>

                {/* Form side */}
                <div className="p-5 md:p-8 bg-card flex flex-col justify-center">
                  <DialogHeader className="mb-2 md:mb-3">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] md:text-xs font-medium uppercase tracking-wider rounded-full mb-2 w-fit">
                      Wait! Before You Go...
                    </span>
                    <DialogTitle className="font-serif text-lg md:text-2xl text-foreground mb-1">
                      Save $1,000 on Zipscreen Blinds
                    </DialogTitle>
                    <p className="text-muted-foreground text-xs md:text-sm">
                      Install 2 or more Zipscreen Blinds before summer. Free motors & electrical connection included.
                    </p>
                  </DialogHeader>

                  {/* Benefits */}
                  <div className="bg-muted/50 rounded-lg px-3 py-2 mb-3">
                    <div className="flex flex-col gap-1.5 text-xs md:text-sm">
                      <span className="flex items-center gap-1.5 text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        Free Measure & Quote
                      </span>
                      <span className="flex items-center gap-1.5 text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        Free Motors & Electrical
                      </span>
                      <span className="flex items-center gap-1.5 text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        5 Year Warranty
                      </span>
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
                            Claim Your $1,000 Saving
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                      {/* Honeypot fields */}
                      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
                        <input type="text" id="exit-website" name="website" tabIndex={-1} autoComplete="off" />
                        <input type="text" id="exit-company" name="company" tabIndex={-1} autoComplete="off" />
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
                    *Terms & conditions apply. Minimum 2 Zipscreen Blinds required.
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

export default ExitIntentPopup;
