import { useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Phone, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitBrochureLead } from "@/lib/guestSubmissions.functions";
import { sendToGhl } from "@/lib/sendToGhl";

interface CallbackRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CallbackRequestModal = ({ open, onOpenChange }: CallbackRequestModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "Required fields missing",
        description: "Please enter your name and phone number.",
        variant: "destructive",
      });
      return;
    }

    // Basic phone validation
    const phoneRegex = /^[\d\s\-+()]{8,20}$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid phone number.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Store the callback request in Supabase
      const { error: dbError } = await submitBrochureLead({ data: {
        name: formData.name.trim(),
        email: `callback-${Date.now()}@callback-request.internal`,
        phone: formData.phone.trim(),
        source_page: `callback-request:${window.location.pathname}`,
        suburb: formData.message.trim() || null,
      } }).then(() => ({ error: null as unknown }), (e: unknown) => ({ error: e }));

      if (dbError) {
        console.error("Database error:", dbError);
      }

      // Send to GHL webhook
      const { error: ghlError } = await sendToGhl({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          sourcePage: window.location.pathname,
          formType: "callback",
          // Honeypot fields
          website: (document.getElementById("callback-website") as HTMLInputElement)?.value || "",
          company: (document.getElementById("callback-company") as HTMLInputElement)?.value || "",
      });

      if (ghlError) {
        console.error("GHL sync error:", ghlError);
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'callback_request',
        form_location: window.location.pathname,
      });

      setIsSuccess(true);

      // Brief success state, then redirect to the thank-you page so tracking tags fire on a dedicated URL
      setTimeout(() => {
        setFormData({ name: "", phone: "", message: "" });
        setIsSuccess(false);
        onOpenChange(false);
        navigate("/thank-you/callback");
      }, 1200);
    } catch (error) {
      console.error("Callback request error:", error);
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset state when closing
      setFormData({ name: "", phone: "", message: "" });
      setIsSuccess(false);
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <Phone className="w-5 h-5 text-primary" />
            Request a Call Back
          </DialogTitle>
          <DialogDescription>
            Leave your details and we'll call you back shortly.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="py-8 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                We'll Call You Soon!
              </h3>
              <p className="text-muted-foreground">
                One of our friendly team members will be in touch shortly.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="callback-name">
                  Your Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="callback-name"
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  maxLength={100}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callback-phone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="callback-phone"
                  type="tel"
                  placeholder="0400 000 000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  maxLength={20}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callback-message">
                  Message <span className="text-muted-foreground text-sm">(Optional)</span>
                </Label>
                <Textarea
                  id="callback-message"
                  placeholder="Tell us briefly what you're looking for..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                  maxLength={500}
                />
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Phone className="w-4 h-4 mr-2" />
                    Request Call Back
                  </>
                )}
              </Button>

              {/* Honeypot fields - hidden from users, filled by bots */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, overflow: "hidden" }}>
                <input type="text" id="callback-website" name="website" tabIndex={-1} autoComplete="off" />
                <input type="text" id="callback-company" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <p className="text-xs text-center text-muted-foreground">
                Or call us directly: <a href="tel:0395444999" className="text-primary hover:underline font-medium">(03) 9544 4999</a>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default CallbackRequestModal;
