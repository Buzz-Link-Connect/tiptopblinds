import { Award, Ruler, Shield, Sparkles } from "lucide-react";

const features = [
  {
    icon: Ruler,
    title: "Free Measure & Quote",
    description: "Expert consultants visit your home to measure and advise on the perfect solution.",
  },
  {
    icon: Sparkles,
    title: "Custom Made",
    description: "Every product is tailored to your exact specifications and style preferences.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium materials and craftsmanship backed by comprehensive warranties.",
  },
  {
    icon: Award,
    title: "25+ Years Experience",
    description: "Trusted by thousands of Australian homeowners for over two decades.",
  },
];

const TrustIndicators = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-5">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
