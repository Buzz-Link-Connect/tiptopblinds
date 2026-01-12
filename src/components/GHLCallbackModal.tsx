import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface GHLCallbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const GHLCallbackModal = ({ open, onOpenChange }: GHLCallbackModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden bg-background border-border">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="text-2xl font-serif text-foreground">
            Request a Call Back
          </DialogTitle>
          <p className="text-muted-foreground text-sm">
            Fill out the form below and we'll get back to you shortly.
          </p>
        </DialogHeader>
        
        <div className="px-2 pb-2">
          <iframe
            src="https://api.leadconnectorhq.com/widget/form/1NxUIwuSKf5yOu3MHOyO"
            style={{
              width: '100%',
              height: '450px',
              border: 'none',
              borderRadius: '8px',
            }}
            id="inline-1NxUIwuSKf5yOu3MHOyO"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Request a call back"
            data-height="450"
            data-layout-iframe-id="inline-1NxUIwuSKf5yOu3MHOyO"
            data-form-id="1NxUIwuSKf5yOu3MHOyO"
            title="Request a call back"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GHLCallbackModal;
