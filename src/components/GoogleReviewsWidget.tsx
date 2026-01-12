import { useEffect } from "react";
import { Star } from "lucide-react";

const GoogleReviewsWidget = () => {
  useEffect(() => {
    // Load the review widget script
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://link.tiptopblinds.co/reputation/assets/review-widget.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(
        `script[src="https://link.tiptopblinds.co/reputation/assets/review-widget.js"]`
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="relative">
      {/* Decorative header */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent flex-1 max-w-32" />
        <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-full shadow-soft border border-border">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-primary fill-primary" />
            ))}
          </div>
          <span className="text-sm font-medium text-foreground">Google Reviews</span>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent flex-1 max-w-32" />
      </div>

      {/* Widget container with elegant styling */}
      <div className="bg-card rounded-lg shadow-elegant border border-border/50 overflow-hidden">
        <div className="p-1 md:p-2">
          <iframe
            className="lc_reviews_widget rounded-md"
            src="https://link.tiptopblinds.co/reputation/widgets/review_widget/Lox7GtIURq3tZ8yiUInz?widgetId=696493662d4dbfae4575aa94"
            frameBorder="0"
            scrolling="no"
            style={{ 
              minWidth: "100%", 
              width: "100%",
              minHeight: "500px",
              background: "transparent",
            }}
            title="Google Reviews"
          />
        </div>
      </div>

      {/* Decorative bottom accent */}
      <div className="flex justify-center mt-6">
        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-primary/30 to-transparent rounded-full" />
      </div>
    </div>
  );
};

export default GoogleReviewsWidget;
