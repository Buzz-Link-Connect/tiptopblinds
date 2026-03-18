import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./PageTransition";
import ScrollToTop from "./ScrollToTop";
import Index from "@/pages/Index";

// Lazy-load all pages except the homepage
const Products = lazy(() => import("@/pages/Products"));
const ProductCategory = lazy(() => import("@/pages/ProductCategory"));
const ProductDetail = lazy(() => import("@/pages/ProductDetail"));
const SheerCurtainsPage = lazy(() => import("@/pages/SheerCurtainsPage"));
const RollerBlindsPage = lazy(() => import("@/pages/RollerBlindsPage"));
const BlockoutBlindsPage = lazy(() => import("@/pages/BlockoutBlindsPage"));
const SheerRollerBlindsPage = lazy(() => import("@/pages/SheerRollerBlindsPage"));
const DoubleRollerBlindsPage = lazy(() => import("@/pages/DoubleRollerBlindsPage"));
const RomanBlindsPage = lazy(() => import("@/pages/RomanBlindsPage"));
const SkylightBlindsPage = lazy(() => import("@/pages/SkylightBlindsPage"));
const DoubleCurtainsPage = lazy(() => import("@/pages/DoubleCurtainsPage"));
const ShuttersPage = lazy(() => import("@/pages/ShuttersPage"));
const MotorisedRollerBlindsPage = lazy(() => import("@/pages/MotorisedRollerBlindsPage"));
const MotorisedCurtainsPage = lazy(() => import("@/pages/MotorisedCurtainsPage"));
const MotorisedOutdoorBlindsPage = lazy(() => import("@/pages/MotorisedOutdoorBlindsPage"));
const MotorisedAccessoriesPage = lazy(() => import("@/pages/MotorisedAccessoriesPage"));
const AwningsPage = lazy(() => import("@/pages/AwningsPage"));
const FoldingArmAwningsPage = lazy(() => import("@/pages/FoldingArmAwningsPage"));
const AlfrescoZipScreensPage = lazy(() => import("@/pages/AlfrescoZipScreensPage"));
const ExternalVenetiansPage = lazy(() => import("@/pages/ExternalVenetiansPage"));
const ExternalRoofSystemsPage = lazy(() => import("@/pages/ExternalRoofSystemsPage"));
const EstimatorPage = lazy(() => import("@/pages/EstimatorPage"));
const About = lazy(() => import("@/pages/About"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Testimonials = lazy(() => import("@/pages/Testimonials"));
const Contact = lazy(() => import("@/pages/Contact"));
const ServiceAreas = lazy(() => import("@/pages/ServiceAreas"));
const SuburbPage = lazy(() => import("@/pages/SuburbPage"));
const SuburbProductPage = lazy(() => import("@/pages/SuburbProductPage"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Showroom = lazy(() => import("@/pages/Showroom"));

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
          <Route path="/products/:category" element={<PageTransition><ProductCategory /></PageTransition>} />
          <Route path="/products/curtains/sheer-curtains" element={<PageTransition><SheerCurtainsPage /></PageTransition>} />
          <Route path="/products/blinds/roller-blinds" element={<PageTransition><RollerBlindsPage /></PageTransition>} />
          <Route path="/products/blinds/blockout-blinds" element={<PageTransition><BlockoutBlindsPage /></PageTransition>} />
          <Route path="/products/blinds/sheer-roller-blinds" element={<PageTransition><SheerRollerBlindsPage /></PageTransition>} />
          <Route path="/products/blinds/double-roller-blinds" element={<PageTransition><DoubleRollerBlindsPage /></PageTransition>} />
          <Route path="/products/curtains/roman-blinds" element={<PageTransition><RomanBlindsPage /></PageTransition>} />
          <Route path="/products/blinds/skylight-blinds" element={<PageTransition><SkylightBlindsPage /></PageTransition>} />
          <Route path="/products/curtains/double-curtains" element={<PageTransition><DoubleCurtainsPage /></PageTransition>} />
          <Route path="/products/shutters" element={<PageTransition><ShuttersPage /></PageTransition>} />
          <Route path="/products/motorisation/motorised-roller-blinds" element={<PageTransition><MotorisedRollerBlindsPage /></PageTransition>} />
          <Route path="/products/motorisation/motorised-curtains" element={<PageTransition><MotorisedCurtainsPage /></PageTransition>} />
          <Route path="/products/motorisation/motorised-outdoor-blinds" element={<PageTransition><MotorisedOutdoorBlindsPage /></PageTransition>} />
          <Route path="/products/motorisation/accessories" element={<PageTransition><MotorisedAccessoriesPage /></PageTransition>} />
          <Route path="/products/awnings" element={<PageTransition><AwningsPage /></PageTransition>} />
          <Route path="/products/awnings/folding-arm-awnings" element={<PageTransition><FoldingArmAwningsPage /></PageTransition>} />
          <Route path="/products/outdoor/alfresco-zip-screens" element={<PageTransition><AlfrescoZipScreensPage /></PageTransition>} />
          <Route path="/products/outdoor/external-venetians" element={<PageTransition><ExternalVenetiansPage /></PageTransition>} />
          <Route path="/products/outdoor/external-roof-systems" element={<PageTransition><ExternalRoofSystemsPage /></PageTransition>} />
          <Route path="/estimate" element={<PageTransition><EstimatorPage /></PageTransition>} />
          
          <Route path="/products/:category/:product" element={<PageTransition><ProductDetail /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
          <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
          <Route path="/showroom" element={<PageTransition><Showroom /></PageTransition>} />
          <Route path="/service-areas" element={<PageTransition><ServiceAreas /></PageTransition>} />
          <Route path="/service-areas/:suburb" element={<PageTransition><SuburbPage /></PageTransition>} />
          <Route path="/service-areas/:suburb/:product" element={<PageTransition><SuburbProductPage /></PageTransition>} />
          <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
          <Route path="/blog/:slug" element={<PageTransition><BlogPost /></PageTransition>} />
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
};

export default AnimatedRoutes;
