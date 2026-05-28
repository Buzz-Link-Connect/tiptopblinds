import { useState, useRef } from "react";
import { Upload, X, FileText } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ACCEPTED_FILE_TYPES = ".pdf,.jpg,.jpeg,.png,.dwg,.dxf";
const MAX_FILE_SIZE_MB = 20;
const MAX_FILES = 5;

interface SubmitPlansModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SubmitPlansModal = ({ open, onOpenChange }: SubmitPlansModalProps) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    message: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    const valid: File[] = [];

    for (const file of newFiles) {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        toast({
          title: `${file.name} exceeds ${MAX_FILE_SIZE_MB}MB limit`,
          variant: "destructive",
        });
        continue;
      }
      valid.push(file);
    }

    setFiles((prev) => {
      const combined = [...prev, ...valid].slice(0, MAX_FILES);
      if (prev.length + valid.length > MAX_FILES) {
        toast({
          title: `Maximum ${MAX_FILES} files allowed`,
          variant: "destructive",
        });
      }
      return combined;
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadFiles = async (): Promise<string[]> => {
    const urls: string[] = [];
    const submissionId = (crypto as any).randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    for (const file of files) {
      const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const path = `${submissionId}/${safeName}`;
      const { error } = await supabase.storage
        .from("contact-plans")
        .upload(path, file);
      if (error) {
        console.error("Upload error:", error);
        continue;
      }
      // Bucket is private; generate a long-lived signed URL for admin/CRM access (1 year)
      const { data: urlData, error: signErr } = await supabase.storage
        .from("contact-plans")
        .createSignedUrl(path, 60 * 60 * 24 * 365);
      if (signErr || !urlData) {
        console.error("Signed URL error:", signErr);
        continue;
      }
      urls.push(urlData.signedUrl);
    }
    return urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    if (files.length === 0) {
      toast({
        title: "Please upload at least one file",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const fileUrls = await uploadFiles();

      // Send to Buzzlink CRM via edge function
      const { error } = await supabase.functions.invoke("send-to-ghl", {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          suburb: formData.suburb,
          message: formData.message,
          formType: "plans_upload",
          sourcePage: window.location.pathname,
          fileUrls,
        },
      });

      if (error) {
        console.error("CRM sync error:", error);
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'submit_plans',
        form_location: window.location.pathname,
      });

      toast({
        title: "Plans submitted successfully!",
        description: `Your ${files.length} file(s) and details have been received. We'll be in touch within 24 hours.`,
      });

      // Confetti celebration using inline canvas
      const duration = 2000;
      const end = Date.now() + duration;
      const colors = ["#D4A853", "#1a1a1a", "#ffffff", "#b8962e"];
      const canvas = document.createElement("canvas");
      canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
      document.body.appendChild(canvas);
      const ctx = canvas.getContext("2d")!;
      canvas.width = window.innerWidth * devicePixelRatio;
      canvas.height = window.innerHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      const W = window.innerWidth, H = window.innerHeight;
      const particles = Array.from({ length: 120 }, () => ({
        x: W / 2 + (Math.random() - 0.5) * W * 0.8,
        y: H * 0.6,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 16 - 4,
        size: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 10,
      }));
      const frame = () => {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.vy += 0.4; p.rot += p.rotV;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        });
        if (Date.now() < end) requestAnimationFrame(frame);
        else canvas.remove();
      };
      requestAnimationFrame(frame);

      setFormData({ name: "", email: "", phone: "", suburb: "", message: "" });
      setFiles([]);
      onOpenChange(false);
    } catch {
      toast({
        title: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg w-[95vw] max-h-[90vh] overflow-y-auto">
        <DialogTitle className="font-serif text-xl md:text-2xl text-foreground">
          Submit Your Plans
        </DialogTitle>
        <DialogDescription className="text-muted-foreground text-sm">
          Building or renovating? Upload your plans and we'll prepare a detailed
          quote for all your window furnishing needs.
        </DialogDescription>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="plans-name"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Name *
              </label>
              <Input
                id="plans-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-background"
              />
            </div>
            <div>
              <label
                htmlFor="plans-phone"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Phone *
              </label>
              <Input
                id="plans-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-background"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="plans-email"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Email *
              </label>
              <Input
                id="plans-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-background"
              />
            </div>
            <div>
              <label
                htmlFor="plans-suburb"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Suburb
              </label>
              <Input
                id="plans-suburb"
                name="suburb"
                value={formData.suburb}
                onChange={handleChange}
                className="bg-background"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="plans-message"
              className="block text-sm font-medium text-foreground mb-1.5"
            >
              Project Details
            </label>
            <Textarea
              id="plans-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={3}
              className="bg-background"
              placeholder="Number of windows, room types, any specific requirements..."
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Upload Plans / Photos *
            </label>
            <div
              className="border-2 border-dashed border-border rounded-sm p-5 text-center cursor-pointer hover:border-accent/50 transition-colors bg-background"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-5 h-5 text-muted-foreground mx-auto mb-1.5" />
              <p className="text-sm text-muted-foreground">
                Click to upload or drag & drop
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                PDF, JPG, PNG, DWG — up to {MAX_FILE_SIZE_MB}MB each (max{" "}
                {MAX_FILES} files)
              </p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_FILE_TYPES}
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            {files.length > 0 && (
              <ul className="mt-2 space-y-1.5">
                {files.map((file, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between bg-secondary rounded-sm px-3 py-2 text-sm"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileText className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="truncate">{file.name}</span>
                      <span className="text-muted-foreground text-xs flex-shrink-0">
                        ({(file.size / 1024 / 1024).toFixed(1)}MB)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="ml-2 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button
            type="submit"
            variant="premium"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Your Plans"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SubmitPlansModal;

/**
 * Hook to manage Submit Plans modal state.
 */
export function useSubmitPlans() {
  const [plansOpen, setPlansOpen] = useState(false);
  const openPlans = () => setPlansOpen(true);

  const SubmitPlansDialog = () => (
    <SubmitPlansModal open={plansOpen} onOpenChange={setPlansOpen} />
  );

  return { plansOpen, openPlans, SubmitPlansDialog };
}
