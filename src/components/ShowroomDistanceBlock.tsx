import { Link } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSuburbBySlug } from "@/data/serviceAreas";
import { getSuburbHubContent } from "@/data/suburbHubContent";

interface ShowroomDistanceBlockProps {
  suburb: { name: string; slug: string; postcode: string };
  /** e.g. "Blinds Shop", "Awnings Shop", "Window Furnishings Store" */
  shopLabel: string;
  /** e.g. "blinds", "awnings", "shutters" */
  productKeyword?: string;
  className?: string;
}

/**
 * "Visit Our Clayton Showroom — only Xkm from {suburb}" block.
 * Designed to capture "[product] shop near me / [suburb]" search intent
 * by combining proximity, shop terminology, NAP, and an embedded map.
 */
const ShowroomDistanceBlock = ({
  suburb,
  shopLabel,
  productKeyword = "window furnishings",
  className = "",
}: ShowroomDistanceBlockProps) => {
  const suburbRecord = getSuburbBySlug(suburb.slug);
  const distance = suburbRecord ? `about ${getSuburbHubContent(suburbRecord).distanceKm} km` : "a short drive";

  return (
    <section className={`section-padding bg-secondary/40 ${className}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch"
        >
          {/* Copy block */}
          <div className="bg-primary text-primary-foreground p-8 md:p-12 rounded-sm flex flex-col justify-center">
            <span className="label-uppercase text-accent block mb-4">
              <Store className="w-4 h-4 inline mr-2 -mt-0.5" />
              {shopLabel} Near {suburb.name}
            </span>
            <h2 className="heading-section mb-5">
              {suburb.slug === "clayton" ? <>Visit Our Showroom — <em className="italic">Right Here in Clayton</em></> : <>Visit Our Clayton Showroom — <em className="italic">{distance}</em> from {suburb.name}</>}
            </h2>
            <p className="text-base md:text-lg text-primary-foreground/80 mb-6">
              {suburb.slug === "clayton" ? "Our showroom and factory are right here in Clayton at 46–50 Buckland Street, Clayton VIC 3168. See, touch, and compare every product before you buy." : <>Looking for a {shopLabel.toLowerCase()} near {suburb.name}? Our flagship Clayton showroom is {distance} away — the closest premium {productKeyword} store servicing {suburb.name} ({suburb.postcode}). See, touch, and compare every product before you buy.</>}
            </p>

            <div className="space-y-3 mb-8 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <address className="not-italic text-primary-foreground/85">
                  <strong className="text-primary-foreground">Tip Top Blinds</strong><br />
                  46–50 Buckland Street, Clayton VIC 3168
                </address>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-primary-foreground/85">
                  Mon–Thu 8:30am–5pm · Fri 8:30am–3pm · Sun 9:30am–12:30pm
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="brass" size="lg">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=46%E2%80%9350+Buckland+Street+Clayton+VIC+3168&origin=${encodeURIComponent(suburb.name + " VIC " + suburb.postcode)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions from {suburb.name}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="premiumOutline"
                size="lg"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link to="/showroom">Tour the Showroom</Link>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-sm overflow-hidden shadow-lg min-h-[320px] lg:min-h-full aspect-[4/3] lg:aspect-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3147.165015899409!2d145.13017597631398!3d-37.92657524049462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad66b2a0c2c399f%3A0xd8a81f13dbfc0fae!2sTipTop%20Blinds!5e0!3m2!1sen!2sau!4v1767882488834!5m2!1sen!2sau"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Tip Top Blinds — ${shopLabel} near ${suburb.name}`}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ShowroomDistanceBlock;
