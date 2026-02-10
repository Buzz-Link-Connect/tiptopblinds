import { useState } from "react";
import { MapPin, Clock, Phone, Mail, Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import showroomImage from "@/assets/showroom-hero.jpg";

const Showroom = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    preferredDate: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Showroom visit booked!",
      description: "We'll confirm your appointment within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", suburb: "", preferredDate: "", message: "" });
    setIsSubmitting(false);
  };

  const highlights = [
    "Touch & feel 500+ fabric samples",
    "See motorised curtains in action",
    "Get expert design advice on the spot",
    "Factory-direct pricing — no middlemen",
    "Free parking on-site",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full min-h-[60vh] md:min-h-[70vh] overflow-hidden flex items-end">
        <motion.img
          src={showroomImage}
          alt="Tip Top Blinds designer showroom in Clayton, Melbourne"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--charcoal))/0.7] via-[hsl(var(--charcoal))/0.2] to-transparent" />
        <div className="container relative z-10 mx-auto px-6 lg:px-8 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="label-uppercase text-accent mb-4 block drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">Clayton, Melbourne</span>
            <h1 className="heading-hero text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              Visit Our Designer Showroom
            </h1>
            <p className="text-lg md:text-xl text-white/85 max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
              Experience Melbourne's largest collection of blinds, curtains, shutters and awnings — all under one roof.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Details + Booking Form */}
      <section className="section-padding bg-background">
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
                Why Visit <em className="text-accent not-italic">In Person?</em>
              </h2>
              <p className="text-body mb-8">
                Our Clayton showroom is purpose-built to showcase the full range of Tip Top products. 
                From floor-to-ceiling motorised sheer curtains to plantation shutters and outdoor awnings, 
                you'll see everything in real-life scale — not just a small swatch. Our design consultants 
                are on hand to guide you through fabric choices, operating systems and pricing.
              </p>

              <div className="space-y-3 mb-10">
                {highlights.map((item) => (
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
                    <p className="text-sm text-muted-foreground">Sat: 10am – 3pm</p>
                    <p className="text-sm text-muted-foreground">Sun: Closed</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">
                      <a href="tel:1300888794" className="hover:text-accent transition-colors">1300 888 794</a>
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

            {/* Right — Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="bg-secondary p-8 md:p-10 rounded-sm">
                <h3 className="font-serif text-2xl text-foreground mb-2">Book a Showroom Visit</h3>
                <p className="text-sm text-muted-foreground mb-8">
                  Reserve a time with one of our design consultants for a personalised tour.
                </p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Input
                    name="name"
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="suburb"
                    placeholder="Your Suburb"
                    value={formData.suburb}
                    onChange={handleChange}
                  />
                  <Input
                    name="preferredDate"
                    type="date"
                    placeholder="Preferred Date"
                    value={formData.preferredDate}
                    onChange={handleChange}
                  />
                  <Textarea
                    name="message"
                    placeholder="What products are you interested in? (optional)"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                  />
                  <Button type="submit" variant="premium" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Book My Visit"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Walk-ins are also welcome during opening hours.
                  </p>
                </form>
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
