import { motion } from "framer-motion";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const FeaturedVideoSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-uppercase block mb-4">As Seen On The Block</span>
          <h2 className="heading-section text-foreground">
            See Our Blinds in Action
          </h2>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <YouTubeEmbed
            videoId="VVGVinom1B8"
            title="Tip Top Blinds - As Seen On The Block"
            className="shadow-elegant"
            aspectRatioPadding
          />
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedVideoSection;
