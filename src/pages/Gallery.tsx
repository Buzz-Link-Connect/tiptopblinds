import { useState, useMemo, useEffect } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";
import Lightbox from "@/components/Lightbox";
import { galleryImages, galleryCategories, curtainSubcategories, type CurtainSubcategory } from "@/data/galleryImages";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSubcategory, setActiveSubcategory] = useState<CurtainSubcategory | "All">("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: galleryImages.length };
    galleryCategories.forEach(cat => {
      if (cat !== "All") counts[cat] = galleryImages.filter(img => img.category === cat).length;
    });
    return counts;
  }, []);

  const subcategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: galleryImages.filter(img => img.category === "Curtains").length,
    };
    curtainSubcategories.forEach(sub => {
      counts[sub] = galleryImages.filter(img => img.category === "Curtains" && img.subcategory === sub).length;
    });
    return counts;
  }, []);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return galleryImages;
    if (activeCategory === "Curtains" && activeSubcategory !== "All") {
      return galleryImages.filter(img => img.category === "Curtains" && img.subcategory === activeSubcategory);
    }
    return galleryImages.filter(img => img.category === activeCategory);
  }, [activeCategory, activeSubcategory]);

  useEffect(() => {
    const pageTitle = "Gallery | Window Furnishing Inspiration | Tip Top Blinds";
    const pageUrl = "https://tiptopblinds.com.au/gallery";
    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Browse our gallery of blinds, curtains, shutters & awnings installations across Melbourne homes. Get inspired for your next project.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Browse our gallery of blinds, curtains, shutters & awnings installations across Melbourne homes. Get inspired for your next project.");
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', pageUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', pageUrl);
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "gallery-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Gallery","item":"https://tiptopblinds.com.au/gallery"}]},{"@type":"WebPage","name":"Gallery | Window Furnishing Inspiration","description":"Browse our gallery of premium blinds, curtains, shutters and awnings installations across Melbourne homes.","url":"https://tiptopblinds.com.au/gallery","isPartOf":{"@id":"https://tiptopblinds.com.au/#website"}}]});
    document.head.appendChild(s);
    return () => { document.getElementById("gallery-jsonld")?.remove(); document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne"; if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au"); };
  }, []);


  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Portfolio</span>
          <h1 className="heading-display text-foreground mb-6">
            Inspiration Gallery
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Explore our collection of completed projects and discover how we've 
            transformed homes across Melbourne with beautiful window furnishings.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {galleryCategories.map((category) => (
              <button
                key={category}
                aria-pressed={activeCategory === category}
                aria-label={`${category} (${categoryCounts[category]} images)`}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveSubcategory("All");
                  setSelectedImage(null);
                }}
                className={`px-6 py-2 text-sm font-medium rounded-sm transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-muted"
                }`}
              >
                {category}
                <span className={`ml-1.5 text-xs rounded-full px-1.5 py-0.5 ${
                  activeCategory === category
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {categoryCounts[category]}
                </span>
              </button>
            ))}
          </div>

          {/* Curtains sub-filter */}
          {activeCategory === "Curtains" && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {(["All", ...curtainSubcategories] as const).map((sub) => (
                <button
                  key={sub}
                  aria-pressed={activeSubcategory === sub}
                  aria-label={`${sub} (${subcategoryCounts[sub] ?? 0} images)`}
                  onClick={() => {
                    setActiveSubcategory(sub);
                    setSelectedImage(null);
                  }}
                  className={`px-4 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                    activeSubcategory === sub
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {sub}
                  <span className="ml-1.5 text-[10px] opacity-70">
                    {subcategoryCounts[sub] ?? 0}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <button
                key={`${image.category}-${index}`}
                onClick={() => setSelectedImage(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm cursor-pointer bg-muted"
              >
                <LazyImage
                  src={image.src}
                  alt={image.alt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  placeholderClassName="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-primary-foreground text-sm font-medium">
                    {image.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={filteredImages}
        currentIndex={selectedImage}
        onClose={() => setSelectedImage(null)}
        onNavigate={(index) => setSelectedImage(index)}
      />

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Create Your Dream Space?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Let us help you choose the perfect window furnishings for your home.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Your Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
