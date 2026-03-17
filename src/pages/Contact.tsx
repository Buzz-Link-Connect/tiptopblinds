import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    product: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Thank you for your enquiry!",
      description: "One of our consultants will be in touch within 24 hours.",
    });
    
    setFormData({
      name: "",
      email: "",
      phone: "",
      suburb: "",
      product: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const benefits = [
    "No obligation consultation",
    "Expert design advice",
    "Accurate measurements",
    "Competitive pricing",
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Get in Touch</span>
          <h1 className="heading-display text-foreground mb-6">
            Book Your Free Measure & Quote
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Take the first step towards beautifully dressed windows. 
            Our expert consultants will visit your home at a time that suits you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="heading-subsection text-foreground mb-6">
                Request a Consultation
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label htmlFor="suburb" className="block text-sm font-medium text-foreground mb-2">
                      Suburb
                    </label>
                    <Input
                      id="suburb"
                      name="suburb"
                      value={formData.suburb}
                      onChange={handleChange}
                      className="bg-background"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="product" className="block text-sm font-medium text-foreground mb-2">
                    Product Interest
                  </label>
                  <select
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select a product</option>
                    <option value="blinds">Blinds</option>
                    <option value="curtains">Curtains</option>
                    <option value="shutters">Shutters</option>
                    <option value="awnings">Awnings</option>
                    <option value="multiple">Multiple Products</option>
                    <option value="unsure">Not Sure Yet</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Tell us about your project
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="bg-background"
                    placeholder="Number of windows, room types, any specific requirements..."
                  />
                </div>
                
                <Button
                  type="submit"
                  variant="brass"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Book My Free Measure & Quote"}
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to be contacted regarding your enquiry.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="bg-secondary p-8 lg:p-10 rounded-sm mb-8">
                <h3 className="font-serif text-xl font-medium text-foreground mb-6">
                  What to Expect
                </h3>
                <ul className="space-y-4 mb-8">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mr-3">
                        <Check className="w-3 h-3 text-accent" />
                      </span>
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <div className="divider-brass mb-6" />
                <p className="text-sm text-muted-foreground">
                  We'll respond within 24 hours to arrange a convenient time for your consultation.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-xl font-medium text-foreground">
                  Other Ways to Reach Us
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Call Us</p>
                      <a href="tel:0395444999" className="text-muted-foreground hover:text-accent transition-colors">
                        (03) 9544 4999
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:info@tiptopblinds.com.au" className="text-muted-foreground hover:text-accent transition-colors">
                        info@tiptopblinds.com.au
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Showroom</p>
                      <p className="text-muted-foreground">46-50 Buckland Street, Clayton VIC 3168</p>
                      <p className="text-sm text-muted-foreground">Serving Melbourne's South East</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Hours</p>
                      <p className="text-muted-foreground">Mon–Fri: 9am – 5pm</p>
                      <p className="text-muted-foreground">Sunday: 10am – 1pm</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Google Maps Embed */}
              <div className="mt-8 rounded-sm overflow-hidden shadow-lg h-[250px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3147.165015899409!2d145.13017597631398!3d-37.92657524049462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad66b2a0c2c399f%3A0xd8a81f13dbfc0fae!2sTipTop%20Blinds!5e0!3m2!1sen!2sau!4v1767882488834!5m2!1sen!2sau"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tip Top Blinds Clayton Showroom Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
