import { useState, useRef, useEffect } from "react";
import { Phone, Mail, MapPin, Clock, Check, Upload, X, FileText } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const ACCEPTED_FILE_TYPES = ".pdf,.jpg,.jpeg,.png,.dwg,.dxf";
const MAX_FILE_SIZE_MB = 20;
const MAX_FILES = 5;

const Contact = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    product: "",
    message: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    const valid: File[] = [];

    for (const file of newFiles) {
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        toast({ title: `${file.name} exceeds ${MAX_FILE_SIZE_MB}MB limit`, variant: "destructive" });
        continue;
      }
      valid.push(file);
    }

    setFiles((prev) => {
      const combined = [...prev, ...valid].slice(0, MAX_FILES);
      if (prev.length + valid.length > MAX_FILES) {
        toast({ title: `Maximum ${MAX_FILES} files allowed`, variant: "destructive" });
      }
      return combined;
    });

    // Reset input so the same file can be re-selected
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadFiles = async (): Promise<string[]> => {
    const urls: string[] = [];
    for (const file of files) {
      const ext = file.name.split(".").pop();
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage.from("contact-plans").upload(path, file);
      if (error) {
        console.error("Upload error:", error);
        continue;
      }
      const { data: urlData } = supabase.storage.from("contact-plans").getPublicUrl(path);
      urls.push(urlData.publicUrl);
    }
    return urls;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let fileUrls: string[] = [];
      if (files.length > 0) {
        fileUrls = await uploadFiles();
      }

      // Simulate form submission (replace with real webhook later)
      await new Promise((resolve) => setTimeout(resolve, 500));

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'form_submission',
        form_name: 'contact_enquiry',
        form_location: window.location.pathname,
      });

      toast({
        title: "Thank you for your enquiry!",
        description: files.length
          ? `Your ${files.length} file(s) and details have been received. We'll be in touch within 24 hours.`
          : "One of our consultants will be in touch within 24 hours.",
      });

      setFormData({ name: "", email: "", phone: "", suburb: "", product: "", message: "" });
      setFiles([]);
    } catch {
      toast({ title: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    "No obligation consultation",
    "Expert design advice",
    "Accurate measurements",
    "Competitive pricing",
  ];

  useEffect(() => {
    document.title = "Contact Us | Free Measure & Quote | Tip Top Blinds Melbourne";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Contact Tip Top Blinds for a free measure & quote. Visit our Clayton showroom or call (03) 9544 4999. Serving all Melbourne suburbs.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Contact Us | Free Measure & Quote | Tip Top Blinds Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Contact Tip Top Blinds for a free measure & quote. Visit our Clayton showroom or call (03) 9544 4999. Serving all Melbourne suburbs.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/contact");
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "contact-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Contact","item":"https://tiptopblinds.com.au/contact"}]},{"@type":"ContactPage","name":"Contact Tip Top Blinds","description":"Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne.","url":"https://tiptopblinds.com.au/contact","mainEntity":{"@type":"LocalBusiness","@id":"https://tiptopblinds.com.au/#business","name":"Tip Top Blinds","telephone":"(03) 9544 4999","email":"info@tiptopblinds.com.au","address":{"@type":"PostalAddress","streetAddress":"46-50 Buckland Street","addressLocality":"Clayton","addressRegion":"VIC","postalCode":"3168","addressCountry":"AU"}}}]});
    document.head.appendChild(s);
    return () => { document.getElementById("contact-jsonld")?.remove(); document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne"; };
  }, []);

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

                {/* File Upload */}
                <div id="plans-upload">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Attach Building Plans / Photos{" "}
                    <span className="text-muted-foreground font-normal">(optional)</span>
                  </label>
                  <div
                    className="border-2 border-dashed border-border rounded-sm p-6 text-center cursor-pointer hover:border-accent/50 transition-colors bg-background"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag & drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      PDF, JPG, PNG, DWG — up to {MAX_FILE_SIZE_MB}MB each (max {MAX_FILES} files)
                    </p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={ACCEPTED_FILE_TYPES}
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file, i) => (
                        <li key={i} className="flex items-center justify-between bg-secondary rounded-sm px-3 py-2 text-sm">
                          <span className="flex items-center gap-2 truncate">
                            <FileText className="w-4 h-4 text-accent flex-shrink-0" />
                            <span className="truncate">{file.name}</span>
                            <span className="text-muted-foreground text-xs flex-shrink-0">
                              ({(file.size / 1024 / 1024).toFixed(1)}MB)
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(i)}
                            className="ml-2 text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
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
                      <p className="text-muted-foreground">Sunday: 9am – 1pm</p>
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
