import MegaMenuHeader from "./MegaMenuHeader";
import Footer from "./Footer";
import BackToTop from "@/components/BackToTop";
import FloatingBrochureButton from "@/components/FloatingBrochureButton";
import FloatingCallbackButton from "@/components/FloatingCallbackButton";
import FloatingShowroomButton from "@/components/FloatingShowroomButton";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <MegaMenuHeader />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
      <FloatingBrochureButton />
      <FloatingCallbackButton />
      <FloatingShowroomButton />
    </div>
    </div>
  );
};

export default Layout;
