import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import TrustIndicators from "@/components/home/TrustIndicators";
import ProductsOverview from "@/components/home/ProductsOverview";
import FeaturedVideoSection from "@/components/home/FeaturedVideoSection";
import ShowroomSection from "@/components/home/ShowroomSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import RecentBlogPosts from "@/components/home/RecentBlogPosts";
import CTASection from "@/components/home/CTASection";
import AwningsOfferPopup from "@/components/AwningsOfferPopup";
import ExitIntentPopup from "@/components/ExitIntentPopup";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TrustIndicators />
      <FeaturedVideoSection />
      <ProductsOverview />
      <ShowroomSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <RecentBlogPosts />
      <CTASection />
      <AwningsOfferPopup />
      <ExitIntentPopup />
    </Layout>
  );
};

export default Index;
