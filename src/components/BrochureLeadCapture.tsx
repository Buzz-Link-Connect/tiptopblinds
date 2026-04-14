import { useState } from "react";
import { Download } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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

interface BrochureLeadCaptureProps {
  suburb?: string;
  sourcePage?: string;
  variant?: "default" | "outline" | "premium" | "premiumOutline";
  size?: "default" | "sm" | "lg" | "xl";
  className?: string;
}

const BrochureLeadCapture = ({
  suburb,
  sourcePage,
  variant = "outline",
  size = "lg",
  className,
}: BrochureLeadCaptureProps) => {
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

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);

    try {
      // Save to database
      const { error } = await supabase.from("brochure_leads").insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        suburb: suburb || null,
        source_page: sourcePage || window.location.pathname,
      });

      if (error) {
        throw error;
      }

      // Send to GoHighLevel CRM (fire and forget - don't block download)
      supabase.functions
        .invoke("send-to-ghl", {
          body: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            suburb: suburb || null,
            sourcePage: sourcePage || window.location.pathname,
            formType: "brochure",
            // Honeypot fields - will be checked server-side
            website: (document.getElementById("brochure-website") as HTMLInputElement)?.value || "",
            company: (document.getElementById("brochure-company") as HTMLInputElement)?.value || "",
          },
        })
        .then((response) => {
          if (response.error) {
            console.error("GHL sync error:", response.error);
          }
        })
        .catch((err) => {
          console.error("GHL sync failed:", err);
        });

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'brochure_download',
        form_location: window.location.pathname,
      });

      // Success - trigger download
      toast({
        title: "Thank you!",
        description: "Your brochure download will start shortly.",
      });

      // Trigger the download
      const link = document.createElement("a");
      link.href = "/brochure.pdf";
      link.download = "TipTop-Blinds-Brochure.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Reset form and close dialog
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
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <Download className="w-4 h-4 mr-2" />
          Download Brochure
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Get Your Free Brochure
          </DialogTitle>
          <DialogDescription>
            Enter your details below and we'll send you our complete product
            guide featuring our range of blinds, curtains, shutters and awnings.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Your name"
                      {...field}
                      disabled={isSubmitting}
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
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      {...field}
                      disabled={isSubmitting}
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
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="0412 345 678"
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              variant="premium"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Download Brochure"}
            </Button>
            {/* Honeypot fields - hidden from users, filled by bots */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
              <input type="text" id="brochure-website" name="website" tabIndex={-1} autoComplete="off" />
              <input type="text" id="brochure-company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              We respect your privacy and will never share your information.
            </p>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default BrochureLeadCapture;
