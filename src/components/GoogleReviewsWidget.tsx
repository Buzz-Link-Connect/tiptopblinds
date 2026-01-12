import { useEffect } from "react";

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
    <div className="google-reviews-widget">
      <iframe
        className="lc_reviews_widget"
        src="https://link.tiptopblinds.co/reputation/widgets/review_widget/Lox7GtIURq3tZ8yiUInz?widgetId=696493662d4dbfae4575aa94"
        frameBorder="0"
        scrolling="no"
        style={{ 
          minWidth: "100%", 
          width: "100%",
          minHeight: "400px",
        }}
        title="Google Reviews"
      />
    </div>
  );
};

export default GoogleReviewsWidget;
