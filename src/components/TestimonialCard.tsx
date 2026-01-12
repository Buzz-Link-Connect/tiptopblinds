import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
  variant?: "default" | "compact";
}

const TestimonialCard = ({ testimonial, variant = "default" }: TestimonialCardProps) => {
  if (variant === "compact") {
    return (
      <div className="bg-card p-6 rounded-sm shadow-soft border border-border/50">
        <div className="flex gap-0.5 mb-3">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 text-primary fill-primary" />
          ))}
        </div>
        
        <p className="text-foreground text-sm leading-relaxed mb-4 line-clamp-4">
          "{testimonial.quote}"
        </p>
        
        <div className="border-t border-border pt-3">
          <p className="font-medium text-foreground text-sm">
            {testimonial.author}
          </p>
          <p className="text-xs text-muted-foreground">
            {testimonial.location}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card p-8 rounded-sm shadow-soft">
      <Quote className="w-8 h-8 text-accent/30 mb-4" />
      
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-primary fill-primary" />
        ))}
      </div>
      
      <p className="text-foreground leading-relaxed mb-6">
        "{testimonial.quote}"
      </p>
      
      <div className="border-t border-border pt-4">
        <p className="font-medium text-foreground">
          {testimonial.author}
        </p>
        <p className="text-sm text-muted-foreground">
          {testimonial.location}
        </p>
        <p className="text-sm text-accent mt-1">
          {testimonial.product}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
