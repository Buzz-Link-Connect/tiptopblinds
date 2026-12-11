import { useEffect, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface BrochureLeadCaptureProps {
  suburb?: string;
  sourcePage?: string;
  variant?: "default" | "outline" | "premium" | "premiumOutline";
  size?: "default" | "sm" | "lg" | "xl";
  className?: string;
}

const BrochureLeadCapture = ({
  variant = "outline",
  size = "lg",
  className,
}: BrochureLeadCaptureProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Listen for GHL form submission postMessage and redirect to thank-you page
  useEffect(() => {
    if (!isOpen) return;

    const handleMessage = (event: MessageEvent) => {
      // GHL widget posts messages from link.tiptopblinds.co / msgsndr.com domains
      let host = "";
      try {
        const u = new URL(event.origin);
        if (u.protocol !== "https:") return;
        host = u.hostname.toLowerCase();
      } catch {
        return;
      }
      const allowedOrigin = ["tiptopblinds.co", "tiptopblinds.com.au", "msgsndr.com", "leadconnectorhq.com", "gohighlevel.com"]
        .some((d) => host === d || host.endsWith(`.${d}`));
      if (!allowedOrigin) return;

      const data = event.data;
      const dataStr =
        typeof data === "string" ? data : JSON.stringify(data || {});

      // GHL form submit events come through with various shapes — match generously
      const isSubmitted =
        /form[_-]?submit|formSubmit|submitted|hsFormCallback|onFormSubmit/i.test(
          dataStr
        );

      if (isSubmitted) {
        setIsOpen(false);
        navigate("/thank-you/brochure");
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [isOpen, navigate]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <Download className="w-4 h-4 mr-2" />
          Download Brochure
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden bg-background border border-border h-[95vh] sm:h-[90vh] max-h-[900px] flex flex-col gap-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border shrink-0">
          <DialogTitle className="font-serif text-2xl tracking-tight">
            Get Your Free Brochure
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Enter your details below and we'll send you our complete product
            guide featuring blinds, curtains, shutters and awnings.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 min-h-0 w-full overflow-hidden bg-background">
          <iframe
            src="https://link.tiptopblinds.co/widget/form/vIqObxCNWEtPr0ifz89Y"
            style={{ width: "100%", height: "100%", border: "none", display: "block" }}
            id="inline-vIqObxCNWEtPr0ifz89Y"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Brochure Form"
            data-height="1073"
            data-layout-iframe-id="inline-vIqObxCNWEtPr0ifz89Y"
            data-form-id="vIqObxCNWEtPr0ifz89Y"
            title="Brochure Form"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BrochureLeadCapture;
