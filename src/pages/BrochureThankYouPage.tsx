import { useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { Phone, Check, ArrowRight, BookOpen, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const BrochureThankYouPage = () => {
  useEffect(() => {
    document.title = "Thank You — Your Brochure Is On Its Way | Tiptop Blinds";

    const metaDesc = document.querySelector('meta[name="description"]');
    const description =
      "Thanks for requesting our product brochure. Check your inbox shortly for the complete Tip Top Blinds product guide featuring blinds, curtains, shutters and awnings.";
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    } else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = description;
      document.head.appendChild(m);
    }

    // Prevent indexing of the thank-you page
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow");

    // Tracking: fire conversion events for GTM + GA4
    const w = window as any;
    w.dataLayer = w.dataLayer || [];

    // 1. Virtual pageview for GTM History/Pageview triggers
    w.dataLayer.push({
      event: "pageview",
      page_path: "/thank-you/brochure",
      page_title: document.title,
      page_location: window.location.href,
    });

    // 2. Custom conversion event for GTM custom-event triggers
    w.dataLayer.push({
      event: "brochure_download_thank_you",
      form_name: "brochure_download",
      conversion_type: "brochure_download",
      page_path: "/thank-you/brochure",
    });

    // 3. GA4 recommended "generate_lead" event
    w.dataLayer.push({
      event: "generate_lead",
      form_name: "brochure_download",
      lead_type: "brochure_download",
      value: 1,
      currency: "AUD",
    });

    // 4. Direct GA4 gtag fallback if GTM isn't loaded
    if (typeof w.gtag === "function") {
      w.gtag("event", "conversion", {
        send_to: "G-6HM8PL1YK9",
        event_category: "lead",
        event_label: "brochure_download",
        value: 1,
        currency: "AUD",
      });
      w.gtag("event", "page_view", {
        page_path: "/thank-you/brochure",
        page_title: document.title,
        page_location: window.location.href,
      });
    }

    return () => {
      const r = document.querySelector('meta[name="robots"]');
      if (r) r.setAttribute("content", "index, follow");
    };
  }, []);

  return (
    <Layout>
      <section className="min-h-[80vh] bg-background flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 mx-auto mb-8 rounded-full bg-secondary flex items-center justify-center"
          >
            <Check className="w-10 h-10 text-primary" strokeWidth={1.5} />
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block px-3 py-1 bg-secondary text-foreground text-xs font-medium uppercase tracking-wider rounded-full mb-4"
          >
            Brochure Request
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-light text-foreground mb-4 tracking-tight"
          >
            Your Brochure Is Ready
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-body text-muted-foreground mb-10 max-w-xl mx-auto"
          >
            Thanks for requesting our product guide. Your brochure should have
            already downloaded to your device — please check your Downloads folder.
            We've also sent a copy to your inbox featuring our full range of blinds,
            curtains, shutters and awnings. If you don't see the email, please check
            your spam folder.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="border border-border rounded-lg p-6 mb-10 bg-card text-left max-w-md mx-auto"
          >
            <h2 className="font-display text-lg font-medium text-foreground mb-4 text-center">
              Have a question?
            </h2>
            <a
              href="tel:0395444999"
              className="flex items-center justify-center gap-3 py-3 text-foreground hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="font-medium">(03) 9544 4999</span>
            </a>
            <p className="text-xs text-center text-muted-foreground mt-2">
              Mon–Thu 8:30am–5pm · Fri 8:30am–3pm · Sun 9:30am–12:30pm
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-3 max-w-md mx-auto mb-8"
          >
            <Button asChild variant="outline" className="w-full">
              <Link to="/products">
                <BookOpen className="w-4 h-4 mr-2" />
                Browse Products
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/showroom">
                <MapPin className="w-4 h-4 mr-2" />
                Visit Our Showroom
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Return to homepage
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default BrochureThankYouPage;
