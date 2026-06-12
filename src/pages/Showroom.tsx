import { useState, useCallback, useEffect, useRef } from "react";
import { MapPin, Clock, Phone, Mail, Check, ArrowRight, Play, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import LazyImage from "@/components/LazyImage";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import ShowroomVideoSlider from "@/components/ShowroomVideoSlider";
import { useCalendly } from "@/components/CalendlyPopup";

// Images - using existing + newly downloaded
import showroomHero from "@/assets/showroom/showroom-hero-banner.png";
import inspirationImg from "@/assets/showroom/fabric-library.png";
import designersImg from "@/assets/showroom/interior-designers.png";
import sfoldSheerImg from "@/assets/showroom/nine-metre-sheer.jpg";
import awningsDisplayImg from "@/assets/showroom/folding-arm-awnings.jpg";
import shuttersImg from "@/assets/showroom/plantation-shutters-display.png";
import fabricLibraryImg from "@/assets/showroom/sheer-curtain-fabric-library.png";
import rollerBlindsImg from "@/assets/showroom/roller-blinds-showroom.jpg";
import nineMetreSheerImg from "@/assets/showroom/nine-metre-sheer-curtain.png";
import doubleCurtainsImg from "@/assets/showroom/double-curtains-pelmet.jpg";
import skylightImg from "@/assets/showroom/skylight-blinds-new.png";
import doubleRollerImg from "@/assets/showroom/double-roller-blinds.jpg";
import fengAwningImg from "@/assets/showroom/feng-folding-arm-awning.jpg";
import hardwareImg from "@/assets/showroom/hardware-brackets.png";
import factoryFloorImg from "@/assets/showroom/factory-floor.jpg";
import factoryWorker1Img from "@/assets/showroom/factory-worker-1.jpg";
import factoryWorker2Img from "@/assets/showroom/factory-worker-2.jpg";

const Showroom = () => {
  const { toast } = useToast();
  const { openCalendly, CalendlyDialog } = useCalendly();
  const calendlyRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    preferredDate: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) return;
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'form_submission',
      form_name: 'showroom_booking',
      form_location: window.location.pathname,
    });

    toast({
      title: "Showroom visit booked!",
      description: "We'll confirm your appointment within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", suburb: "", preferredDate: "", message: "" });
    setIsSubmitting(false);
  };

  const showroomGallery = [
    {
      image: sfoldSheerImg,
      title: "S-Fold Sheer Curtains",
      description: "Behind the front desk at the Tiptop Blinds showroom, an angled S-fold sheer curtain in Zepel's Allusion Snow cascades beautifully along the wall. Made from a linen-blend fabric, this bestseller showcases a natural, organic aesthetic, demonstrating how texture, light filtration, and elegant draping can transform a space with understated sophistication.",
    },
    {
      image: awningsDisplayImg,
      title: "Folding Arm Awnings",
      description: "On display in the Clayton showroom are our folding arm awnings — Shan, Kumo, Piuma, Klip, and Feng — featuring fully enclosed cassettes and open designs with aluminium pelmets. Fully motorised and shown at full scale (5 m wide × 2 m projection), visitors can see exactly how each awning will look and operate.",
    },
    {
      image: shuttersImg,
      title: "Plantation Shutters",
      description: "On display in the Clayton showroom are plantation shutters in timber and faux wood (PVC), perfect for wet areas. Shutters are shown in classic white, Dulux-matched colours, black, and dove gray. A full window of timber bifold shutters with wide blades delivers a stunning \"wow\" effect, showcasing scale and elegance.",
    },
    {
      image: fabricLibraryImg,
      title: "Sheer Curtain Fabric Library",
      description: "The Clayton showroom's fabric library for sheer curtains showcases hundreds of fabrics in a range of shades, textures, and transparency levels. Featuring heading styles like S-fold, wave-fold, pinch pleat, pencil pleat, and more, it allows customers to touch, feel, and explore — the highlight of any visit.",
    },
    {
      image: rollerBlindsImg,
      title: "Roller Blinds Display",
      description: "Almost every new home in Melbourne features roller blinds, and at Tiptop Blinds they can become a true design feature. Our showroom displays fabrics in a variety of colours, textures, transparency levels, and styles. Finished with our flagship wrapped base rail and fully motorised, these roller blinds are both stylish and functional.",
      cropClass: "h-[400px] md:h-[500px] object-cover object-center",
    },
    {
      image: nineMetreSheerImg,
      title: "Nine-Metre Sheer Curtain",
      description: "On display is a spectacular sheer curtain spanning nine metres wall-to-wall and ceiling-to-floor in the contemporary S-fold. Finished with a folded hem one centimetre off the floor and fully motorised, it showcases ultimate luxury and the wow factor.",
    },
    {
      image: doubleCurtainsImg,
      title: "Double Curtains with Recessed Pelmet",
      description: "In the front bay of the showroom, double curtains are displayed in a recessed pelmet, with both tracks fully hidden for a seamless finish. A sheer curtain is installed in a recessed ceiling track, where the plaster is cut to embed the track into the ceiling, creating a completely flush, minimalist aesthetic.",
    },
    {
      image: skylightImg,
      title: "Skylight Blinds",
      description: "In the showroom atrium, skylight blinds showcase both motorised full blockout and translucent fabrics in a zip-screen style. These full-scale displays demonstrate how skylight solutions control light, reduce glare, and maintain comfort.",
      cropClass: "h-[500px] md:h-[600px] object-cover object-top",
    },
    {
      image: doubleRollerImg,
      title: "Double Roller Blinds",
      description: "Our double roller blinds, also called dual roller blinds, are ideal for entry-level window treatments, providing both daytime privacy and night-time blockout. Featured in Linensque blockout and Classic Cool sunscreen fabrics, finished with our flagship wrapped base rail.",
      objectFit: "contain" as const,
    },
    {
      image: fengAwningImg,
      title: "FENG Folding Arm Awning",
      description: "The FENG folding arm awning is our flagship shade solution, featuring a fully enclosed aluminium cassette with a sleek, rounded aesthetic and optional integrated lighting. Fully motorised and retractable, it combines style and functionality.",
    },
    {
      image: hardwareImg,
      title: "Hardware & Brackets",
      description: "At Tiptop Blinds, we showcase a full range of hardware and brackets for single or double roller blinds. Whether installing in the window reveal, on the face or architrave, or using specially designed dual brackets, customers can see exactly how each option works.",
    },
  ];

  const showroomMp4Videos = [
    { src: "/videos/showroom/moodboard.mp4", title: "Moodboard Reel" },
    { src: "/videos/showroom/fabrics.mp4", title: "Fabric Collection" },
    { src: "/videos/showroom/factory-to-showroom.mp4", title: "Factory to Showroom" },
    { src: "/videos/showroom/on-trend-curtains.mp4", title: "On Trend Curtains" },
    { src: "/videos/showroom/awnings.mp4", title: "Awnings" },
    { src: "/videos/showroom/showroom-footage.mp4", title: "Showroom Footage" },
    { src: "/videos/showroom/high-end-showroom.mp4", title: "High End Showroom" },
    { src: "/videos/showroom/skylights.mp4", title: "Skylight Blinds" },
    { src: "/videos/showroom/google-cast-blinds.mp4", title: "Google Cast & Blinds" },
    { src: "/videos/showroom/inspiration-showroom.mp4", title: "Inspiration Showroom" },
    { src: "/videos/showroom/signs.mp4", title: "Showroom Signs" },
    { src: "/videos/showroom/on-trend-moodboard.mp4", title: "On Trend Moodboard" },
    { src: "/videos/showroom/bw-reel.mp4", title: "B&W Reel" },
  ];

  const showroomVideos = [
    { id: "42ivD3AquwE", title: "Showroom Tour" },
    { id: "KyPvW4nXtWo", title: "Product Displays" },
    { id: "qi4THVYcVJg", title: "Motorised Systems" },
  ];

  useEffect(() => {
    document.title = "Showroom Clayton | Visit Our Window Furnishing Display | Tip Top Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Visit our Clayton showroom to see and feel our full range of blinds, curtains, shutters & awnings. Open 6 days. Free parking.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Showroom Clayton | Visit Our Window Furnishing Display | Tip Top Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Visit our Clayton showroom to see and feel our full range of blinds, curtains, shutters & awnings. Open 6 days. Free parking.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/showroom");
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "showroom-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Showroom","item":"https://tiptopblinds.com.au/showroom"}]},{"@type":"FurnitureStore","name":"Tip Top Blinds Showroom","description":"Visit our Clayton showroom to see and feel our full range of window furnishings.","url":"https://tiptopblinds.com.au/showroom","address":{"@type":"PostalAddress","streetAddress":"46-50 Buckland Street","addressLocality":"Clayton","addressRegion":"VIC","postalCode":"3168","addressCountry":"AU"},"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday"],"opens":"09:00","closes":"17:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Sunday","opens":"09:00","closes":"13:00"}],"telephone":"(03) 9544 4999"}]});
    document.head.appendChild(s);
    return () => { document.getElementById("showroom-jsonld")?.remove(); document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne"; };
  }, []);

  return (
    <Layout>
      {/* Hero Image — full width, matching other pages */}
      <section className="relative w-full h-[60vh] md:h-screen overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <img
            src={showroomHero}
            alt="Tip Top Blinds designer showroom in Clayton, Melbourne"
            className="w-full h-full object-cover object-center"
            fetchPriority="high"
          />
        </motion.div>
      </section>

      {/* Hero Content — below the image */}
      <section className="bg-foreground py-10 md:py-14">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
          >
            <div className="flex items-center gap-6">
              <div>
                <span className="label-uppercase text-accent mb-3 block">Clayton, Melbourne</span>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-background mb-0">
                  Visit Our Designer Showroom
                </h1>
              </div>
              <Button size="lg" className="hidden md:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6" asChild>
                <a href="#book-showroom-visit">Book a Visit</a>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-background/80 text-xs md:text-sm whitespace-nowrap">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>Mon–Fri 9am–5pm &nbsp;|&nbsp; Sun 9am–1pm</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>46-50 Buckland St, Clayton 3168</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:95444999" className="text-accent hover:underline font-medium">9544 4999</a>
              </div>
            </div>
            <Button size="lg" className="md:hidden w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" asChild>
              <a href="#book-showroom-visit">Book a Showroom Visit</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Video — Harry & Tash from The Block */}
      <section className="section-padding bg-secondary overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-tight text-foreground" style={{ fontFamily: "'Metropolis', sans-serif" }}>
              Harry &amp; Tash from THE BLOCK Visit the Tiptop Blinds Clayton Showroom
            </h2>
          </motion.div>
          <div className="max-w-5xl mx-auto">
            <YouTubeEmbed
              videoId="xbcvNk9WPOQ"
              title="Harry & Tash from THE BLOCK visit the Tiptop Blinds Clayton showroom"
              className="shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Block 1 — Inspiration Centre */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-section text-foreground mb-6">
                Your Window Furnishing <em className="text-accent not-italic">Inspiration Centre</em>
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  If you're building, renovating, updating your window furnishings or planning outdoor shade solutions, a visit to the Tiptop Blinds Clayton showroom is the ideal place to start. Located at the front of our factory, our purpose-built inspiration centre lets you see and operate full-size displays of sheer and blockout roller blinds, double roller blinds, curtains and sheers, plantation shutters, motorised systems, outdoor awnings, Zip-style pergola blinds and retractable roof systems — all in one space.
                </p>
                <p>
                  Instead of choosing from small swatches, you'll experience how fabrics fall, how blinds glide, how motors operate, and how colours, textures and hardware finishes look at scale in real settings.
                </p>
                <p>
                  We offer a complimentary 1-hour design consultation with an experienced specialist, providing tailored advice on layering curtains with blinds, balancing privacy and natural light, selecting bedroom blockout options, choosing the right sunscreen openness, and integrating hard-wired or battery motorisation. For alfresco areas and exterior windows, we assess sun direction, wind exposure and usability to recommend the most effective awnings, pergola blinds or retractable roofing systems for year-round comfort.
                </p>
                <p>
                  Bring your floor plans, photos, videos and flooring or joinery samples so we can deliver cohesive, design-led recommendations tailored to your home — giving you clarity and confidence before you invest. Book your free consultation online and experience the difference firsthand.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Button variant="premium" size="lg" asChild>
                  <a href="#book-showroom-visit">
                    Visit Clayton Showroom
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">
                    Book a Free Measure & Quote
                  </Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-sm group"
            >
              <LazyImage
                src={inspirationImg}
                alt="Tiptop Blinds Clayton showroom inspiration centre"
                className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Showroom Gallery — alternating image/text blocks */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="label-uppercase text-accent mb-3 block">On Display</span>
            <h2 className="heading-section text-foreground">
              What You'll Find in Our Showroom
            </h2>
          </motion.div>
          <div className="space-y-12 md:space-y-24">
            {showroomGallery.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:[direction:rtl]" : ""
                }`}
              >
                <div className="overflow-hidden rounded-sm shadow-lg group">
                  <LazyImage
                    src={item.image}
                    alt={item.title}
                    className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.08] ${
                      item.cropClass ? item.cropClass : "h-auto object-contain"
                    }`}
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:[direction:ltr]" : ""}>
                  <h3 className="text-xl md:text-2xl font-medium text-foreground mb-4">{item.title}</h3>
                  <p className="text-body leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Block 2 — Interior Designers */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-sm order-2 lg:order-1 group"
            >
              <LazyImage
                src={designersImg}
                alt="Interior designers sourcing at Tiptop Blinds showroom"
                className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="heading-section text-foreground mb-6">
                A Sourcing Destination for Interior Designers
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  The Tiptop Blinds Clayton showroom is a professional sourcing space for interior designers — visit independently or with clients to select the right window furnishings for any project. Designed as an inspiration and specification centre, it lets designers move beyond small swatches and plan complete window furnishing schedules in one location.
                </p>
                <p>
                  Bring floor plans, finish schedules, joinery samples, flooring selections and concept boards. Working with our consultants, you can browse hundreds of fabric books, hardware finishes and motorisation options, and explore full-size displays of roller blinds, curtains, sheers, plantation shutters and outdoor shade systems — making it easy to specify products that suit the design intent, budget and function.
                </p>
                <p>
                  Clients can also be involved, reviewing trends, technologies and options. Whether they need superior room darkening, toddler-friendly sleep solutions, or shading for north- and west-facing windows, every consideration can be assessed and addressed onsite.
                </p>
                <p>
                  For interior designers sourcing for residential projects, the Clayton showroom offers clarity, expertise and a streamlined path from concept to specification.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <Button variant="premium" size="lg" asChild>
                  <a href="#book-showroom-visit">
                    Visit Clayton Showroom
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Block 3 — Nicole from Liberty Interiors Video */}
      <section className="section-padding bg-background overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-tight text-foreground" style={{ fontFamily: "'Metropolis', sans-serif" }}>
              Nicole from Liberty Interiors Sources Window Furnishings at the Tiptop Showroom
            </h2>
          </motion.div>
          <div className="max-w-5xl mx-auto">
            <YouTubeEmbed
              videoId="incQLIN5aJ0"
              title="Nicole from Liberty Interiors Sources Window Furnishings at the Tiptop Showroom"
              className="shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Video Carousel — Explore Our Showroom */}
      <ShowroomVideoSlider
        videos={showroomMp4Videos}
        mobileVideos={[
          { src: "/videos/showroom/mobile-factory-to-showroom.mp4", title: "Factory to Showroom" },
          { src: "/videos/showroom/mobile-showroom-footage.mp4", title: "Showroom Footage" },
          { src: "/videos/showroom/mobile-on-trend-curtains.mp4", title: "On Trend Curtains" },
        ]}
        youtubeVideos={showroomVideos}
      />


      {/* Tom & Sarah-Jane from The Block Video */}
      <section className="section-padding bg-secondary overflow-hidden">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-tight text-foreground" style={{ fontFamily: "'Metropolis', sans-serif" }}>
              Tom and Sarah-Jane from The Block Visit Tiptop Blinds
            </h2>
          </motion.div>
          <div className="max-w-5xl mx-auto">
            <YouTubeEmbed
              videoId="_iU3XFo_-PA"
              title="Tom and Sarah-Jane from The Block Visit Tiptop Blinds"
              className="shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Factory Story Block */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-section text-foreground mb-6">
                Made Right Here in <em className="text-accent not-italic">Clayton</em>
              </h2>
              <p className="text-body leading-relaxed">
                Located directly in front of the Clayton factory, the Tiptop Blinds showroom showcases window furnishings and outdoor shade solutions crafted by our skilled team, manufacturing quality products since 1956. Customers are encouraged to visit, say hello, and see firsthand where their blinds, curtains, shutters, and awnings are expertly made by our dedicated staff.
              </p>
              <Button variant="premium" size="lg" className="mt-8" asChild>
                <a href="#book-showroom-visit">
                  Book Your Visit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-3"
            >
              {/* Wide top image spanning full width */}
              <div className="col-span-2 overflow-hidden rounded-sm shadow-md group">
                <LazyImage
                  src={factoryFloorImg}
                  alt="Tiptop Blinds Clayton factory floor"
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
              {/* Two portrait images side by side */}
              <div className="overflow-hidden rounded-sm shadow-md group">
                <LazyImage
                  src={factoryWorker1Img}
                  alt="Tiptop Blinds factory team member assembling roller blinds"
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
              <div className="overflow-hidden rounded-sm shadow-md group">
                <LazyImage
                  src={factoryWorker2Img}
                  alt="Tiptop Blinds factory craftsman at work"
                  className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking Form + Details */}
      <section id="booking-form" className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left — Showroom Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-section text-foreground mb-6">
                Plan Your <em className="text-accent not-italic">Visit</em>
              </h2>
              <p className="text-body mb-8">
                Our Clayton showroom is purpose-built to showcase the full range of Tip Top products. 
                From floor-to-ceiling motorised sheer curtains to plantation shutters and outdoor awnings, 
                you'll see everything in real-life scale — not just a small swatch. Our design consultants 
                are on hand to guide you through fabric choices, operating systems and pricing.
              </p>

              <div className="space-y-3 mb-10">
                {[
                  "Touch & feel 500+ fabric samples",
                  "See motorised curtains in action",
                  "Get expert design advice on the spot",
                  "Factory-direct pricing — no middlemen",
                  "Free parking on-site",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>

              {/* Address & Hours */}
              <div className="space-y-5 border-t border-border pt-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">46-50 Buckland Street</p>
                    <p className="text-sm text-muted-foreground">Clayton, VIC 3168</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Opening Hours</p>
                    <p className="text-sm text-muted-foreground">Mon–Fri: 9am – 5pm</p>
                    <p className="text-sm text-muted-foreground">Sunday: 9am – 1pm</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">
                      <a href="tel:95444999" className="hover:text-accent transition-colors">9544 4999</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">
                      <a href="mailto:info@tiptopblinds.com.au" className="hover:text-accent transition-colors">info@tiptopblinds.com.au</a>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right — Calendly Booking */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div id="book-showroom-visit" className="bg-background p-6 md:p-8 rounded-sm shadow-sm scroll-mt-24">
                <h3 className="text-2xl font-medium text-foreground mb-2">Book a Showroom Visit</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Reserve a time with one of our design consultants for a personalised tour.
                </p>
                <div
                  ref={calendlyRef}
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/tiptop-blinds/tiptop-blinds-showroom-visit?hide_event_type_details=1&hide_gdpr_banner=1"
                  style={{ minWidth: "320px", height: "700px" }}
                />
                <p className="text-xs text-muted-foreground text-center mt-4">
                  Walk-ins are also welcome during opening hours.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="w-full h-[400px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.5!2d145.1191!3d-37.9254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad66b5c1e3e7e1d%3A0x1a0b3e5c0f2d4e6a!2s46-50+Buckland+St%2C+Clayton+VIC+3168!5e0!3m2!1sen!2sau!4v1"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Tip Top Blinds Clayton Showroom Location"
        />
      </section>
    </Layout>
  );
};

export default Showroom;