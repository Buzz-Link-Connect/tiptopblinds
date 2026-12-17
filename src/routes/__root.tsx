import { lazy, Suspense, useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  type ErrorComponentProps,
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
// Sign-in state is only needed on the admin and sign-in pages; loading it
// lazily keeps the database client out of every public page's first download.
const AuthProvider = lazy(() => import("@/hooks/useAuth").then((m) => ({ default: m.AuthProvider })));
import PageTransition from "@/components/PageTransition";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import appCss from "../styles.css?url";
import { syncTwitterDocument } from "@/lib/twitterMeta";
import { syncPageSchemas } from "@/lib/schemaParity.browser";
import { handleGhlLeadMessage } from "@/lib/trackLead";
import { SHOWROOM_OPENING_HOURS_SPECIFICATION } from "@/data/showroomHours";

const SITE_TITLE = "Tiptop Blinds | Roller Blinds, Curtains & Awnings Melbourne";
const SITE_DESCRIPTION =
  "Melbourne's trusted window furnishings specialist. Custom roller blinds, curtains & awnings. Free measure & quote. Showroom in Clayton.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/MCH9uWd79RRsWSq12842ClA2Jsm1/social-images/social-1776068197249-external-venetians-external-collections-extensive-range-tiptop-blinds-melbourne-4.webp";

const LOCAL_BUSINESS_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": "https://tiptopblinds.com.au/#business",
  name: "Tiptop Blinds",
  description:
    "Premium window furnishings for Melbourne homes. Quality blinds, curtains, shutters and awnings with free measure and quote.",
  url: "https://tiptopblinds.com.au",
  telephone: "(03) 9544 4999",
  email: "info@tiptopblinds.com.au",
  address: {
    "@type": "PostalAddress",
    streetAddress: "46–50 Buckland Street",
    addressLocality: "Clayton",
    addressRegion: "VIC",
    postalCode: "3168",
    addressCountry: "AU",
  },
  openingHoursSpecification: SHOWROOM_OPENING_HOURS_SPECIFICATION,
  areaServed: "Melbourne",
  priceRange: "$$",
  sameAs: ["https://www.facebook.com/tiptopblinds", "https://www.instagram.com/tiptopblinds", "https://share.google/nThiDm4lLxlinNIVT"],
});

// Google Tag Manager bootstrap (ported from index.html)
const GTM_SNIPPET =
  "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NBBDWNMG');";

// Google Analytics (ported from index.html)
const GA_SNIPPET =
  "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-6HM8PL1YK9');";

// Chat downloads immediately, independently of deferred marketing/form scripts.
// The vendor handles DOM readiness itself, so the head can start its request.
const CHAT_WIDGET_SNIPPET =
  '(function(){window.company_id="6b1100517659cf7f23d29387";var c=document.createElement("script");c.src="https://api.nextlevelai.site/widget/widget.js";c.async=true;c.crossOrigin="anonymous";document.head.appendChild(c);})();';

// Buzzlink form embed still waits for a body and the existing deferred trigger.
const THIRD_PARTY_LOADERS_SNIPPET =
  '(function(){function load(){var t=document.body;if(!t)return;var f=document.createElement("script");f.src="https://link.tiptopblinds.co/js/form_embed.js";f.async=true;f.crossOrigin="anonymous";t.appendChild(f);}if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",load);}else{load();}})();';

// Loads GTM (which also fires GA4, Google Ads and the Facebook pixel), gtag.js,
// and form embeds on the first user interaction
// or ~3.5s after page load (whichever comes first), so they don't compete with
// the first paint on mobile. Everything still loads on every page.
const DEFERRED_THIRD_PARTY =
  "(function(){var done=false;function run(){if(done)return;done=true;" +
  ["scroll", "pointerdown", "keydown", "touchstart", "mousemove"].map((e) => `removeEventListener('${e}',run,{passive:true});`).join("") +
  GTM_SNIPPET +
  "var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=G-6HM8PL1YK9';document.head.appendChild(g);" +
  THIRD_PARTY_LOADERS_SNIPPET +
  "}" +
  ["scroll", "pointerdown", "keydown", "touchstart", "mousemove"].map((e) => `addEventListener('${e}',run,{passive:true});`).join("") +
  "function later(){setTimeout(function(){(window.requestIdleCallback||function(f){f()})(run,{timeout:1500});},3500);}" +
  "if(document.readyState==='complete'){later();}else{addEventListener('load',later);}})();";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "google-site-verification",
        content: "SDKBPVNpAVjQY1kH1dqzBhJugCJeycrg5iy3zmeWEqA",
      },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Tip Top Blinds" },
      {
        name: "keywords",
        content:
          "blinds, curtains, shutters, awnings, window furnishings, Melbourne, custom blinds, plantation shutters, Clayton",
      },
      { name: "geo.region", content: "AU-VIC" },
      { name: "geo.placename", content: "Clayton, Melbourne" },
      { name: "geo.position", content: "-37.9254;145.1209" },
      { name: "ICBM", content: "-37.9254, 145.1209" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:locale", content: "en_AU" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "preconnect", href: "https://api.nextlevelai.site", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://widget.nextlevelai.site", crossOrigin: "anonymous" },
      // Self-hosted fonts: preload only the two weights used above the fold.
      { rel: "preload", href: "/fonts/Metropolis-Light.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/fonts/Metropolis-Regular.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      
      { rel: "alternate", hrefLang: "en-au", href: "https://tiptopblinds.com.au" },
      { rel: "alternate", hrefLang: "x-default", href: "https://tiptopblinds.com.au" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Tiptop Blinds Blog",
        href: "https://tiptopblinds.com.au/blog/rss.xml",
      },
    ],
    scripts: [
      // dataLayer + gtag queue are set up immediately so any early events are
      // kept; the heavy third-party files load later (see DEFERRED_THIRD_PARTY).
      { children: GA_SNIPPET },
      { children: CHAT_WIDGET_SNIPPET },
      { id: "site-business-jsonld", type: "application/ld+json", children: LOCAL_BUSINESS_JSONLD },
      { children: DEFERRED_THIRD_PARTY },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

const SITE_ORIGIN = "https://tiptopblinds.com.au";

function RootShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Self-referencing canonical / og:url so every route points at itself, not the homepage.
  const cleanPath = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const canonicalUrl = cleanPath === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${cleanPath}`;
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
      </head>
      <body>
        {/* Google Tag Manager (noscript) — ported from index.html */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NBBDWNMG"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const needsAuth = pathname.startsWith("/admin") || pathname.startsWith("/auth");

  useEffect(() => {
    window.addEventListener("message", handleGhlLeadMessage);
    return () => window.removeEventListener("message", handleGhlLeadMessage);
  }, []);

  useEffect(() => {
    syncTwitterDocument();
    const observer = new MutationObserver(syncTwitterDocument);
    observer.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ["content"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    syncPageSchemas();
    const observer = new MutationObserver(syncPageSchemas);
    observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname]);

  // ported from App.tsx — GTM click tracking for tel/mailto/outbound links
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const telAnchor = target.closest('a[href^="tel:"]');
      if (telAnchor) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "phone_click",
          phone_number: (telAnchor as HTMLAnchorElement).href.replace("tel:", ""),
          click_location: window.location.pathname,
        });
      }
      const mailAnchor = target.closest('a[href^="mailto:"]');
      if (mailAnchor) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "email_click",
          email_address: (mailAnchor as HTMLAnchorElement).href.replace("mailto:", ""),
          click_location: window.location.pathname,
        });
      }
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (
        anchor &&
        anchor.href &&
        anchor.hostname &&
        anchor.hostname !== window.location.hostname &&
        !anchor.href.startsWith("tel:") &&
        !anchor.href.startsWith("mailto:")
      ) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "outbound_click",
          outbound_url: anchor.href,
          outbound_text: anchor.textContent?.trim() || "",
          click_location: window.location.pathname,
        });
      }
    };
    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {needsAuth ? (
          <Suspense fallback={null}>
            <AuthProvider>
              <PageTransition key={pathname}>
                <Outlet />
              </PageTransition>
            </AuthProvider>
          </Suspense>
        ) : (
          <PageTransition key={pathname}>
            <Outlet />
          </PageTransition>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md w-full text-center">
        <h1 className="heading-subsection text-foreground mb-3">This page didn't load</h1>
        <p className="text-body mb-8">
          Something went wrong on our end. You can try again or head back home.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            className="btn-premium"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Try again
          </button>
          <a href="/" className="btn-outline-premium">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
