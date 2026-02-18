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
        
        <div className="px-2 pb-2" style={{ height: '508px' }}>
          <iframe
            src="https://link.tiptopblinds.co/widget/form/Zf98WINhw9CpDz1V8mvH"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              borderRadius: '4px',
            }}
            id="inline-Zf98WINhw9CpDz1V8mvH"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="B-006-CB. Request A Call Back From Sales (During Business Hours)"
            data-height="508"
            data-layout-iframe-id="inline-Zf98WINhw9CpDz1V8mvH"
            data-form-id="Zf98WINhw9CpDz1V8mvH"
            title="B-006-CB. Request A Call Back From Sales (During Business Hours)"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GHLCallbackModal;
