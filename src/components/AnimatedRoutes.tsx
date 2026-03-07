import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./PageTransition";
import ScrollToTop from "./ScrollToTop";
import Index from "@/pages/Index";
import Products from "@/pages/Products";
import ProductCategory from "@/pages/ProductCategory";
import ProductDetail from "@/pages/ProductDetail";
import SheerCurtainsPage from "@/pages/SheerCurtainsPage";
import RollerBlindsPage from "@/pages/RollerBlindsPage";
import BlockoutBlindsPage from "@/pages/BlockoutBlindsPage";
import SheerRollerBlindsPage from "@/pages/SheerRollerBlindsPage";
import DoubleRollerBlindsPage from "@/pages/DoubleRollerBlindsPage";
import RomanBlindsPage from "@/pages/RomanBlindsPage";
import SkylightBlindsPage from "@/pages/SkylightBlindsPage";
import DoubleCurtainsPage from "@/pages/DoubleCurtainsPage";
import ShuttersPage from "@/pages/ShuttersPage";
import MotorisedRollerBlindsPage from "@/pages/MotorisedRollerBlindsPage";
import MotorisedCurtainsPage from "@/pages/MotorisedCurtainsPage";
import MotorisedOutdoorBlindsPage from "@/pages/MotorisedOutdoorBlindsPage";
import MotorisedAccessoriesPage from "@/pages/MotorisedAccessoriesPage";
import AwningsPage from "@/pages/AwningsPage";
import FoldingArmAwningsPage from "@/pages/FoldingArmAwningsPage";
import AlfrescoZipScreensPage from "@/pages/AlfrescoZipScreensPage";
import ExternalVenetiansPage from "@/pages/ExternalVenetiansPage";
import ExternalRoofSystemsPage from "@/pages/ExternalRoofSystemsPage";
import EstimatorPage from "@/pages/EstimatorPage";

import About from "@/pages/About";
import Gallery from "@/pages/Gallery";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import ServiceAreas from "@/pages/ServiceAreas";
import SuburbPage from "@/pages/SuburbPage";
import SuburbProductPage from "@/pages/SuburbProductPage";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import NotFound from "@/pages/NotFound";
import Showroom from "@/pages/Showroom";

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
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
    </>
  );
};

export default AnimatedRoutes;
