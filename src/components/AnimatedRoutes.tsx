import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "@/lib/router-compat";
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

const ZipScreensPage = lazy(() => import("@/pages/ZipScreensPage"));
const ExternalVenetiansPage = lazy(() => import("@/pages/ExternalVenetiansPage"));
const CustomBlindsMelbournePage = lazy(() => import("@/pages/CustomBlindsMelbournePage"));
const VenetianBlindsMelbourneGuidePage = lazy(() => import("@/pages/VenetianBlindsMelbourneGuidePage"));
const ExternalRoofSystemsPage = lazy(() => import("@/pages/ExternalRoofSystemsPage"));
const EstimatorPage = lazy(() => import("@/pages/EstimatorPage"));
const About = lazy(() => import("@/pages/About"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Testimonials = lazy(() => import("@/pages/Testimonials"));
const Contact = lazy(() => import("@/pages/Contact"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/TermsOfService"));
const ServiceAreas = lazy(() => import("@/pages/ServiceAreas"));
const SuburbPage = lazy(() => import("@/pages/SuburbPage"));
const SuburbProductPage = lazy(() => import("@/pages/SuburbProductPage"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const BlogRedirect = lazy(() => import("@/pages/BlogRedirect"));
const Auth = lazy(() => import("@/pages/Auth"));
const AdminBlog = lazy(() => import("@/pages/admin/AdminBlog"));
const AdminBlogEditor = lazy(() => import("@/pages/admin/AdminBlogEditor"));
const AdminBlogBulkUpload = lazy(() => import("@/pages/admin/AdminBlogBulkUpload"));
const LegacyRedirect = lazy(() => import("@/components/LegacyRedirect"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Showroom = lazy(() => import("@/pages/Showroom"));
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const CommercialProjectsPage = lazy(() => import("@/pages/CommercialProjectsPage"));
const ResidentialProjectsPage = lazy(() => import("@/pages/ResidentialProjectsPage"));
const TelfordHighettPage = lazy(() => import("@/pages/projects/TelfordHighettPage"));
const HighettProjectPage = lazy(() => import("@/pages/projects/HighettProjectPage"));
const MalvernProjectPage = lazy(() => import("@/pages/projects/MalvernProjectPage"));
const KewProjectPage = lazy(() => import("@/pages/projects/KewProjectPage"));
const MountElizaProjectPage = lazy(() => import("@/pages/projects/MountElizaProjectPage"));
const CaulfieldNorthProjectPage = lazy(() => import("@/pages/projects/CaulfieldNorthProjectPage"));
const GlenWaverleyProjectPage = lazy(() => import("@/pages/projects/GlenWaverleyProjectPage"));
const GlenIrisProjectPage = lazy(() => import("@/pages/projects/GlenIrisProjectPage"));
const HawthornEastProjectPage = lazy(() => import("@/pages/projects/HawthornEastProjectPage"));
const CallbackThankYouPage = lazy(() => import("@/pages/CallbackThankYouPage"));
const MotorisedBlindsThankYouPage = lazy(() => import("@/pages/MotorisedBlindsThankYouPage"));
const ZipscreenThankYouPage = lazy(() => import("@/pages/ZipscreenThankYouPage"));
const BrochureThankYouPage = lazy(() => import("@/pages/BrochureThankYouPage"));
const ConsultationThankYouPage = lazy(() => import("@/pages/ConsultationThankYouPage"));

const LazyPage = ({ children }: { children: React.ReactNode }) => (
  <PageTransition>
    <Suspense fallback={<div className="min-h-screen" />}>
      {children}
    </Suspense>
  </PageTransition>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Index /></PageTransition>} />
          <Route path="/products" element={<LazyPage><Products /></LazyPage>} />
          <Route path="/products/:category" element={<LazyPage><ProductCategory /></LazyPage>} />
          <Route path="/products/curtains/sheer-curtains" element={<LazyPage><SheerCurtainsPage /></LazyPage>} />
          <Route path="/products/blinds/roller-blinds" element={<LazyPage><RollerBlindsPage /></LazyPage>} />
          <Route path="/products/blinds/blockout-blinds" element={<LazyPage><BlockoutBlindsPage /></LazyPage>} />
          <Route path="/products/blinds/sheer-roller-blinds" element={<LazyPage><SheerRollerBlindsPage /></LazyPage>} />
          <Route path="/products/blinds/double-roller-blinds" element={<LazyPage><DoubleRollerBlindsPage /></LazyPage>} />
          <Route path="/products/curtains/roman-blinds" element={<LazyPage><RomanBlindsPage /></LazyPage>} />
          <Route path="/products/blinds/skylight-blinds" element={<LazyPage><SkylightBlindsPage /></LazyPage>} />
          <Route path="/products/blinds/venetian-blinds-melbourne-guide" element={<LazyPage><VenetianBlindsMelbourneGuidePage /></LazyPage>} />
          <Route path="/products/curtains/double-curtains" element={<LazyPage><DoubleCurtainsPage /></LazyPage>} />
          <Route path="/products/shutters" element={<LazyPage><ShuttersPage /></LazyPage>} />
          <Route path="/products/motorisation/motorised-roller-blinds" element={<LazyPage><MotorisedRollerBlindsPage /></LazyPage>} />
          <Route path="/products/motorisation/motorised-curtains" element={<LazyPage><MotorisedCurtainsPage /></LazyPage>} />
          <Route path="/products/motorisation/motorised-outdoor-blinds" element={<LazyPage><MotorisedOutdoorBlindsPage /></LazyPage>} />
          <Route path="/products/motorisation/accessories" element={<LazyPage><MotorisedAccessoriesPage /></LazyPage>} />
          <Route path="/products/awnings" element={<LazyPage><AwningsPage /></LazyPage>} />
          <Route path="/products/awnings/folding-arm-awnings" element={<LazyPage><FoldingArmAwningsPage /></LazyPage>} />
          {/* Alfresco is a variant of Zipscreens — redirect to canonical Zipscreens page */}
          <Route path="/products/outdoor/alfresco-zip-screens" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/products/outdoor/zipscreens" element={<LazyPage><ZipScreensPage /></LazyPage>} />
          <Route path="/products/outdoor/external-venetians" element={<LazyPage><ExternalVenetiansPage /></LazyPage>} />
          <Route path="/products/outdoor/external-roof-systems" element={<LazyPage><ExternalRoofSystemsPage /></LazyPage>} />
          <Route path="/estimate" element={<LazyPage><EstimatorPage /></LazyPage>} />
          <Route path="/custom-blinds-melbourne" element={<LazyPage><CustomBlindsMelbournePage /></LazyPage>} />
          <Route path="/custom-blinds" element={<LazyPage><LegacyRedirect to="/custom-blinds-melbourne" /></LazyPage>} />
          <Route path="/custom-made-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/custom-blinds-melbourne" /></LazyPage>} />
          <Route path="/custom-made-blinds" element={<LazyPage><LegacyRedirect to="/custom-blinds-melbourne" /></LazyPage>} />
          <Route path="/made-to-measure-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/custom-blinds-melbourne" /></LazyPage>} />
          <Route path="/products/:category/:product" element={<LazyPage><ProductDetail /></LazyPage>} />
          <Route path="/about" element={<LazyPage><About /></LazyPage>} />
          <Route path="/gallery" element={<LazyPage><Gallery /></LazyPage>} />
          <Route path="/testimonials" element={<LazyPage><Testimonials /></LazyPage>} />
          <Route path="/contact" element={<LazyPage><Contact /></LazyPage>} />
          <Route path="/privacy" element={<LazyPage><PrivacyPolicy /></LazyPage>} />
          <Route path="/terms" element={<LazyPage><TermsOfService /></LazyPage>} />
          <Route path="/showroom" element={<LazyPage><Showroom /></LazyPage>} />
          <Route path="/projects" element={<LazyPage><ProjectsPage /></LazyPage>} />
          <Route path="/projects/commercial" element={<LazyPage><CommercialProjectsPage /></LazyPage>} />
          <Route path="/projects/residential" element={<LazyPage><ResidentialProjectsPage /></LazyPage>} />
          <Route path="/projects/residential/13a-telford-highett" element={<LazyPage><TelfordHighettPage /></LazyPage>} />
          <Route path="/13a-telford-highett" element={<LazyPage><TelfordHighettPage /></LazyPage>} />
          <Route path="/projects/highett" element={<LazyPage><HighettProjectPage /></LazyPage>} />
          <Route path="/projects/malvern" element={<LazyPage><MalvernProjectPage /></LazyPage>} />
          <Route path="/projects/kew" element={<LazyPage><KewProjectPage /></LazyPage>} />
          <Route path="/projects/mount-eliza" element={<LazyPage><MountElizaProjectPage /></LazyPage>} />
          <Route path="/projects/caulfield-north" element={<LazyPage><CaulfieldNorthProjectPage /></LazyPage>} />
          <Route path="/projects/glen-waverley" element={<LazyPage><GlenWaverleyProjectPage /></LazyPage>} />
          <Route path="/projects/glen-iris" element={<LazyPage><GlenIrisProjectPage /></LazyPage>} />
          <Route path="/projects/hawthorn-east" element={<LazyPage><HawthornEastProjectPage /></LazyPage>} />
          <Route path="/hyatt-project" element={<LazyPage><HighettProjectPage /></LazyPage>} />
          <Route path="/service-areas" element={<LazyPage><ServiceAreas /></LazyPage>} />
          <Route path="/service-areas/:suburb" element={<LazyPage><SuburbPage /></LazyPage>} />
          <Route path="/service-areas/:suburb/:product" element={<LazyPage><SuburbProductPage /></LazyPage>} />
          <Route path="/thank-you/callback" element={<LazyPage><CallbackThankYouPage /></LazyPage>} />
          <Route path="/thank-you/motorised-blinds-offer" element={<LazyPage><MotorisedBlindsThankYouPage /></LazyPage>} />
          <Route path="/thank-you/zipscreen-offer" element={<LazyPage><ZipscreenThankYouPage /></LazyPage>} />
          <Route path="/thank-you/brochure" element={<LazyPage><BrochureThankYouPage /></LazyPage>} />
          <Route path="/thank-you/consultation" element={<LazyPage><ConsultationThankYouPage /></LazyPage>} />
          <Route path="/blog" element={<LazyPage><Blog /></LazyPage>} />
          <Route path="/blog/:slug" element={<LazyPage><BlogPost /></LazyPage>} />
          <Route path="/auth" element={<LazyPage><Auth /></LazyPage>} />
          <Route path="/admin/blog" element={<LazyPage><AdminBlog /></LazyPage>} />
          <Route path="/admin/blog/bulk" element={<LazyPage><AdminBlogBulkUpload /></LazyPage>} />
          <Route path="/admin/blog/new" element={<LazyPage><AdminBlogEditor /></LazyPage>} />
          <Route path="/admin/blog/:id" element={<LazyPage><AdminBlogEditor /></LazyPage>} />

          {/* Redirects for legacy WordPress product URLs (preserve SEO + fix soft-404s) */}
          <Route path="/zipscreen-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/zipscreen-blinds" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/zip-screens-melbourne" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/zip-screens" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/zipscreens" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/ziptrak-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/ziptrak-blinds" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/outdoor-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/outdoor-blinds" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/products/outdoor-blinds" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/products/outdoor-blinds/zipscreens" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/alfresco-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/alfresco-blinds" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/alfresco-zip-screens" element={<LazyPage><LegacyRedirect to="/products/outdoor/zipscreens" /></LazyPage>} />
          <Route path="/external-venetians" element={<LazyPage><LegacyRedirect to="/products/outdoor/external-venetians" /></LazyPage>} />
          <Route path="/external-roof-systems" element={<LazyPage><LegacyRedirect to="/products/outdoor/external-roof-systems" /></LazyPage>} />

          {/* Legacy folding arm awning paths → premium FAA page */}
          <Route path="/folding-arm-awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/folding-arm-awnings" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/retractable-awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/retractable-awnings" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/patio-awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/patio-awnings" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/alfresco-awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/alfresco-awnings" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/outdoor-awnings-melbourne" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/products/awnings/folding-arm" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />
          <Route path="/products/folding-arm-awnings" element={<LazyPage><LegacyRedirect to="/products/awnings/folding-arm-awnings" /></LazyPage>} />

          {/* Legacy roller blinds redirects (SEO recovery for "roller blinds melbourne") */}
          <Route path="/roller-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/blockout-roller-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/blockout-roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/sunscreen-roller-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/sunscreen-roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/holland-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/holland-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/products/roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/products/blinds/roller" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/blinds/roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/light-filtering-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />
          <Route path="/blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/roller-blinds" /></LazyPage>} />

          {/* Legacy skylight blinds redirects (SEO recovery for "skylight blinds melbourne") */}
          <Route path="/skylight-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/skylight-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/skylight-blind" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/motorised-skylight-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/motorised-skylight-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/skylight-roller-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/skylight-roller-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/blockout-skylight-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/roof-window-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/roof-window-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/velux-blinds-melbourne" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/velux-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/products/blinds/skylight" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/products/skylight-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />
          <Route path="/blinds/skylight-blinds" element={<LazyPage><LegacyRedirect to="/products/blinds/skylight-blinds" /></LazyPage>} />

          {/* Suburb-specific sheer curtains redirects → dedicated suburb sheer curtains page (SEO recovery for "sheer curtains <suburb>" searches) */}
          <Route path="/sheer-curtains-mount-waverley" element={<LazyPage><LegacyRedirect to="/service-areas/mount-waverley/sheer-curtains" /></LazyPage>} />
          <Route path="/sheer-curtains-mt-waverley" element={<LazyPage><LegacyRedirect to="/service-areas/mount-waverley/sheer-curtains" /></LazyPage>} />
          <Route path="/mount-waverley-sheer-curtains" element={<LazyPage><LegacyRedirect to="/service-areas/mount-waverley/sheer-curtains" /></LazyPage>} />
          <Route path="/service-areas/mt-waverley" element={<LazyPage><LegacyRedirect to="/service-areas/mount-waverley" /></LazyPage>} />
          <Route path="/service-areas/mt-waverley/sheer-curtains" element={<LazyPage><LegacyRedirect to="/service-areas/mount-waverley/sheer-curtains" /></LazyPage>} />

          {/* Redirects for old WordPress root-level blog URLs to preserve SEO */}
          <Route path="/top-materials-for-roller-blinds-that-last-through-daily-wear" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/discover-the-benefits-of-blockout-roller-blinds-melbourne" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/discover-the-innovative-features-of-motorised-roller-blinds" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/ultimate-light-control-top-sheer-roller-blinds-options" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/patio-awnings-vs-pergola-blinds" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/top-benefits-of-outdoor-window-awnings-for-melbourne-homes" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/translucent-blinds-the-fine-balance-between-light-and-privacy" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/combining-roller-blinds-with-sheer-curtains-for-a-stylish-home" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/spring-into-alfresco-living-with-outdoor-awnings-more" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/beyond-the-shade-awnings-that-redefine-outdoor-living" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/sheer-blinds-for-enhancing-natural-light" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/why-blackout-blinds-are-your-best-bet-for-rest" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/energy-saving-window-treatments-for-maximum-heat-retention" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/thermal-insulation-how-blinds-and-curtains-enhance-efficiency" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/window-treatment-trends-elevate-your-home-decor" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/smart-living-transform-your-home-with-motorised-window-treatments" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/maximizing-outdoor-living-the-alfresco-zip-screen-revolution" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/transforming-light-the-art-and-science-behind-tiptop-blinds" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/what-are-the-popular-options-for-blinds" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/choosing-the-right-blinds" element={<LazyPage><BlogRedirect /></LazyPage>} />
          <Route path="/transform-your-bathroom-shutters" element={<LazyPage><BlogRedirect /></LazyPage>} />

          <Route path="*" element={<LazyPage><NotFound /></LazyPage>} />
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default AnimatedRoutes;
