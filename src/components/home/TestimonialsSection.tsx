import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The team at Tip Top Blinds transformed our living spaces with beautiful shutters. The quality is exceptional and the installation was flawless. Highly recommend!",
    author: "Sarah Mitchell",
    location: "Mosman, NSW",
    product: "Plantation Shutters",
  },
  {
    quote: "Professional from start to finish. The consultant really understood our vision and helped us choose the perfect curtains. Our home has never looked better.",
    author: "James & Lisa Chen",
    location: "Double Bay, NSW",
    product: "Custom Curtains",
  },
  {
    quote: "Outstanding service and premium quality blinds. The whole process was seamless, from measurement to installation. Worth every penny.",
    author: "Michael Thompson",
    location: "Paddington, NSW",
    product: "Roller Blinds",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-primary">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-accent mx-auto mb-8 opacity-50" />
          
          <div className="relative min-h-[250px] flex items-center justify-center">
            <div
              key={currentIndex}
              className="animate-fade-in"
            >
              <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary-foreground leading-relaxed mb-8">
                "{testimonials[currentIndex].quote}"
              </p>
              
              <div className="space-y-1">
                <p className="text-primary-foreground font-medium">
                  {testimonials[currentIndex].author}
                </p>
                <p className="text-primary-foreground/60 text-sm">
                  {testimonials[currentIndex].location} • {testimonials[currentIndex].product}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full border border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground hover:border-primary-foreground/40 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex
                      ? "bg-accent"
                      : "bg-primary-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full border border-primary-foreground/20 text-primary-foreground/60 hover:text-primary-foreground hover:border-primary-foreground/40 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
