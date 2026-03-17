import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Heart, Ruler } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import CompanyTimeline from "@/components/about/CompanyTimeline";

const values = [
  {
    icon: Award,
    title: "Quality First",
    description: "We never compromise on materials or craftsmanship. Every product meets our exacting standards.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Your satisfaction is our priority. We listen, advise, and deliver beyond expectations.",
  },
  {
    icon: Heart,
    title: "Passion for Design",
    description: "We love what we do. That passion shows in every window treatment we create.",
  },
  {
    icon: Ruler,
    title: "Precision & Care",
    description: "From measurement to installation, we approach every step with meticulous attention.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="label-uppercase block mb-4">About Us</span>
            <h1 className="heading-display text-foreground mb-6">
              Crafting Beautiful Spaces Since 1956
            </h1>
            <p className="text-body-lg">
              For over 70 years, Tip Top Blinds has been the trusted choice for 
              discerning homeowners seeking premium window furnishings across Sydney 
              and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="heading-section text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  What began as a small family business has grown into one of Sydney's 
                  most respected window furnishing specialists. Our journey started with 
                  a simple belief: every home deserves beautiful, quality window treatments 
                  that stand the test of time.
                </p>
                <p>
                  Today, we continue that tradition with the same values that guided us 
                  from the beginning—exceptional quality, honest advice, and a genuine 
                  commitment to customer satisfaction.
                </p>
                <p>
                  We've had the privilege of transforming thousands of Australian homes, 
                  from harbour-side apartments to sprawling family residences. Each project, 
                  regardless of size, receives our full attention and expertise.
                </p>
              </div>
            </div>
            <div className="bg-secondary p-8 lg:p-12 rounded-sm">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">70+</span>
                  <span className="text-sm text-muted-foreground">Years of Experience</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">10K+</span>
                  <span className="text-sm text-muted-foreground">Homes Transformed</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">50+</span>
                  <span className="text-sm text-muted-foreground">Expert Team Members</span>
                </div>
                <div className="text-center">
                  <span className="font-serif text-5xl font-medium text-accent block mb-2">100%</span>
                  <span className="text-sm text-muted-foreground">Custom Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="label-uppercase block mb-4">Our Values</span>
            <h2 className="heading-section text-foreground">
              What Drives Us Every Day
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-5">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Video */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="label-uppercase block mb-4">Visit Us</span>
              <h2 className="heading-section text-foreground mb-6">
                Explore Our Melbourne Showroom
              </h2>
              <p className="text-body mb-6">
                Step inside our showroom and discover an extensive range of blinds, 
                curtains, shutters, and awnings. Our expert team is ready to help you 
                find the perfect window furnishings for your home.
              </p>
              <p className="text-body mb-8">
                Experience our products firsthand, feel the quality of materials, and 
                get personalised advice from our experienced consultants.
              </p>
              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Book a Showroom Visit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="aspect-video rounded-sm overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/8Cy6mUUlt7k?autoplay=1&mute=1&loop=1&playlist=8Cy6mUUlt7k&rel=0&modestbranding=1&playsinline=1&showinfo=0&iv_load_policy=3&controls=0"
                title="Visit Melbourne's Best Blinds Showroom"
                className="w-full h-full"
                style={{ border: 'none' }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <CompanyTimeline />

      {/* Commitment */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-section text-foreground mb-6">
              Our Commitment to You
            </h2>
            <p className="text-body-lg mb-8">
              When you choose Tip Top Blinds, you're choosing more than just window 
              furnishings. You're choosing a partner dedicated to enhancing your home 
              with products that combine beauty, functionality, and lasting quality.
            </p>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Button asChild variant="premium" size="lg">
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="premiumOutline" size="lg">
                <Link to="/gallery">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
