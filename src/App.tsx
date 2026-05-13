import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import AnimatedRoutes from "./components/AnimatedRoutes";
import { AuthProvider } from "@/hooks/useAuth";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const telAnchor = target.closest('a[href^="tel:"]');
      if (telAnchor) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'phone_click',
          phone_number: (telAnchor as HTMLAnchorElement).href.replace('tel:', ''),
          click_location: window.location.pathname,
        });
      }
      const mailAnchor = target.closest('a[href^="mailto:"]');
      if (mailAnchor) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'email_click',
          email_address: (mailAnchor as HTMLAnchorElement).href.replace('mailto:', ''),
          click_location: window.location.pathname,
        });
      }
      const anchor = target.closest('a') as HTMLAnchorElement | null;
      if (anchor && anchor.href && anchor.hostname && anchor.hostname !== window.location.hostname && !anchor.href.startsWith('tel:') && !anchor.href.startsWith('mailto:')) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'outbound_click',
          outbound_url: anchor.href,
          outbound_text: anchor.textContent?.trim() || '',
          click_location: window.location.pathname,
        });
      }
    };
    document.addEventListener('click', handleLinkClick);
    return () => document.removeEventListener('click', handleLinkClick);
  }, []);

  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AnimatedRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
