import { motion } from "framer-motion";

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
          <div className="relative w-full rounded-lg overflow-hidden shadow-elegant" style={{ paddingBottom: '56.25%' }}>
            <iframe
              src="https://www.youtube.com/embed/VVGVinom1B8?autoplay=1&mute=1&loop=1&playlist=VVGVinom1B8&rel=0&modestbranding=1&playsinline=1&showinfo=0&iv_load_policy=3&controls=0"
              title="Tip Top Blinds - As Seen On The Block"
              className="absolute inset-0 w-full h-full"
              style={{ border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedVideoSection;
