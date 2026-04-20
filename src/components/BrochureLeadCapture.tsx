import { useState } from "react";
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

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <Download className="w-4 h-4 mr-2" />
          Download Brochure
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden max-h-[90vh]">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-serif text-2xl">
            Get Your Free Brochure
          </DialogTitle>
          <DialogDescription>
            Enter your details below and we'll send you our complete product
            guide featuring our range of blinds, curtains, shutters and awnings.
          </DialogDescription>
        </DialogHeader>
        <div className="w-full h-[70vh] px-2 pb-2">
          <iframe
            src="https://link.tiptopblinds.co/widget/form/vIqObxCNWEtPr0ifz89Y"
            style={{ width: "100%", height: "100%", border: "none", borderRadius: "8px" }}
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
