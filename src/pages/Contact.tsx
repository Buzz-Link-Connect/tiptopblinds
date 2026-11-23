import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Clock, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";

const Contact = () => {
  const contactFaqs = [
    { question: "Is the measure and quote really free?", answer: "Yes. We visit your Melbourne home, measure the windows, discuss suitable products and provide a written, itemised quote without obligation." },
    { question: "Can I see products before choosing?", answer: "Yes. Visit the Clayton showroom at 46–50 Buckland Street to compare fabrics, colours, tracks, shutters, blinds, awnings and working motorised displays." },
    { question: "Do you work across Melbourne?", answer: "Yes. Tip Top Blinds provides free measure and quote appointments across metropolitan Melbourne. Contact us with your suburb and project details so we can arrange the right visit." },
  ];
  // The Buzzlink embed script rewrites the iframe's DOM, so only render it
  // after hydration to keep server and client markup identical.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Load Buzzlink form embed script once
  useEffect(() => {
    const SRC = "https://link.tiptopblinds.co/js/form_embed.js";
    if (document.querySelector(`script[src="${SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const benefits = [
    "No obligation consultation",
    "Expert design advice",
    "Accurate measurements",
    "Competitive pricing",
  ];

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Contact Tip Top Blinds for a free measure & quote. Visit our Clayton showroom or call (03) 9544 4999. Serving all Melbourne suburbs.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Contact Us | Free Measure & Quote | Tiptop Blinds Melbourne");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Contact Tiptop Blinds for a free measure & quote. Visit our Clayton showroom or call (03) 9544 4999. Serving all Melbourne suburbs.");
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au/contact");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/contact");
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "contact-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Contact","item":"https://tiptopblinds.com.au/contact"}]},{"@type":"ContactPage","name":"Contact Tiptop Blinds","description":"Contact us for a free measure and quote on blinds, curtains, shutters and awnings in Melbourne.","url":"https://tiptopblinds.com.au/contact","mainEntity":{"@type":["LocalBusiness","HomeAndConstructionBusiness"],"@id":"https://tiptopblinds.com.au/#business","name":"Tiptop Blinds","url":"https://tiptopblinds.com.au","telephone":"(03) 9544 4999","email":"info@tiptopblinds.com.au","address":{"@type":"PostalAddress","streetAddress":"46-50 Buckland Street","addressLocality":"Clayton","addressRegion":"VIC","postalCode":"3168","addressCountry":"AU"},"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday"],"opens":"08:30","closes":"17:00"}, {"@type":"OpeningHoursSpecification","dayOfWeek":"Friday","opens":"08:30","closes":"15:00"},{"@type":"OpeningHoursSpecification","dayOfWeek":"Sunday","opens":"09:30","closes":"12:30"}],"areaServed":{"@type":"City","name":"Melbourne"}}},{"@type":"FAQPage","mainEntity":contactFaqs.map((faq)=>({"@type":"Question","name":faq.question,"acceptedAnswer":{"@type":"Answer","text":faq.answer}}))}]});
    document.head.appendChild(s);
    return () => { document.getElementById("contact-jsonld")?.remove(); if (ogUrl) ogUrl.setAttribute('content', "https://tiptopblinds.com.au"); };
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
              
              <div suppressHydrationWarning className="rounded-sm overflow-hidden bg-background border border-border" style={{ minHeight: "1078px" }}>
                {mounted && (
                  <iframe
                    src="https://link.tiptopblinds.co/widget/form/eFXJ1mQ90nIU05ujtdGA"
                    style={{ width: "100%", minHeight: "1078px", height: "1078px", border: "none", borderRadius: "4px", display: "block" }}
                    id="inline-eFXJ1mQ90nIU05ujtdGA"
                    data-layout="{'id':'INLINE'}"
                    data-trigger-type="alwaysShow"
                    data-trigger-value=""
                    data-activation-type="alwaysActivated"
                    data-activation-value=""
                    data-deactivation-type="neverDeactivate"
                    data-deactivation-value=""
                    data-form-name="B-008-CUF. Contact Us Form (on the website)"
                    data-height="1078"
                    data-layout-iframe-id="inline-eFXJ1mQ90nIU05ujtdGA"
                    data-form-id="eFXJ1mQ90nIU05ujtdGA"
                    title="B-008-CUF. Contact Us Form (on the website)"
                  />
                )}
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                By submitting this form, you agree to be contacted regarding your enquiry.
              </p>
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
                       <p className="text-sm text-muted-foreground">Serving metropolitan Melbourne</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Hours</p>
                      <p className="text-muted-foreground">Mon–Thu: 8:30am – 5pm</p>
                      <p className="text-muted-foreground">Friday: 8:30am – 3pm</p>
                      <p className="text-muted-foreground">Sunday: 9:30am – 12:30pm</p>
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

      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
          <h2 className="heading-section text-foreground mb-8">What Happens at a Free Measure & Quote?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div><h3 className="font-serif text-xl font-medium mb-3">1. Tell Us About the Rooms</h3><p className="text-body">Start with the form above or call (03) 9544 4999. Tell us which windows you are updating and whether light, privacy, insulation, outdoor shade or easy operation is the main concern.</p></div>
            <div><h3 className="font-serif text-xl font-medium mb-3">2. We Visit and Measure</h3><p className="text-body">A consultant visits your home, checks each opening and brings samples suited to the project. You can compare materials and colours in the same light as your room.</p></div>
            <div><h3 className="font-serif text-xl font-medium mb-3">3. You Receive a Clear Quote</h3><p className="text-body">We explain the recommended products and provide a written, itemised quote. There is no obligation. If you proceed, your order is made to measure in our Clayton factory before installation.</p></div>
          </div>
          <h2 className="heading-section text-foreground mb-5">Visit, Call or Book a Home Appointment</h2>
          <p className="text-body mb-10">The showroom and factory are at 46–50 Buckland Street, Clayton VIC 3168. We are open Monday to Thursday from 8:30am to 5pm, Friday from 8:30am to 3pm and Sunday from 9:30am to 12:30pm. Home appointments are available across metropolitan Melbourne, including the south-east, bayside, inner east and Mornington Peninsula areas listed on our service pages. If your suburb is not shown, contact us and we will confirm availability.</p>
          <h2 className="heading-section text-foreground mb-6">Quick Questions</h2>
          <div className="space-y-6">{contactFaqs.map((faq) => <div key={faq.question}><h3 className="font-serif text-lg font-medium text-foreground mb-2">{faq.question}</h3><p className="text-body">{faq.answer}</p></div>)}</div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
