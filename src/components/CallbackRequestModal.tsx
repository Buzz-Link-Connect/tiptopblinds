import { useState } from "react";
import { Phone, X, Check, Loader2 } from "lucide-react";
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
import { supabase } from "@/integrations/supabase/client";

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
    preferredTime: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone) {
      toast({
        title: "Required fields missing",
        description: "Please enter your name and phone number.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Store the callback request in Supabase
      const { error } = await supabase.from("brochure_leads").insert({
        name: formData.name,
        email: `callback-${Date.now()}@placeholder.com`, // Placeholder since email is required
        phone: formData.phone,
        source_page: `callback-request:${window.location.pathname}`,
        suburb: formData.preferredTime ? `Preferred time: ${formData.preferredTime}` : null,
      });

      if (error) throw error;

      setIsSuccess(true);
      
      // Reset after showing success
      setTimeout(() => {
        setFormData({ name: "", phone: "", preferredTime: "", message: "" });
        setIsSuccess(false);
        onOpenChange(false);
      }, 2000);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-display">
            <Phone className="w-5 h-5 text-primary" />
            Request a Call Back
          </DialogTitle>
          <DialogDescription>
            Leave your details and we'll call you back at a time that suits you.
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
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="w-8 h-8 text-green-600" />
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
                <Label htmlFor="callback-name">Your Name *</Label>
                <Input
                  id="callback-name"
                  placeholder="John Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callback-phone">Phone Number *</Label>
                <Input
                  id="callback-phone"
                  type="tel"
                  placeholder="0400 000 000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callback-time">Preferred Time (Optional)</Label>
                <Input
                  id="callback-time"
                  placeholder="e.g., Weekday mornings, After 3pm"
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="callback-message">Message (Optional)</Label>
                <Textarea
                  id="callback-message"
                  placeholder="Tell us briefly what you're looking for..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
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

              <p className="text-xs text-center text-muted-foreground">
                Or call us directly: <a href="tel:1300123456" className="text-primary hover:underline font-medium">1300 123 456</a>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default CallbackRequestModal;
