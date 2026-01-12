import Header from "./Header";
import Footer from "./Footer";
import BackToTop from "@/components/BackToTop";
import FloatingBrochureButton from "@/components/FloatingBrochureButton";
import FloatingCallbackButton from "@/components/FloatingCallbackButton";
import TestGHLCallbackButton from "@/components/TestGHLCallbackButton";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
      <FloatingBrochureButton />
      <FloatingCallbackButton />
      <TestGHLCallbackButton />
    </div>
  );
};

export default Layout;
