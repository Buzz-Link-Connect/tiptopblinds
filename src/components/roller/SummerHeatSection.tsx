import { Link } from "@/lib/router-compat";
import { Button } from "@/components/ui/button";

const SummerHeatSection = () => (
  <section className="section-padding bg-secondary/30">
    <div className="container mx-auto px-6 lg:px-8 max-w-3xl">
      <h2 className="heading-section text-foreground mb-6">Keeping the summer heat out</h2>
      <div className="space-y-4">
        <p className="text-body">Melbourne summers can swing from mild to scorching in a day. The right roller blind helps a room stay comfortable without shutting out the whole day.</p>
        <p className="text-body">Sunscreen roller blinds cut glare and take the edge off the heat, while you still see the garden or street outside. They suit living rooms and home offices where you want light and a view.</p>
        <p className="text-body">For west-facing rooms and bedrooms, <Link to="/products/blinds/blockout-blinds" className="underline">blockout roller blinds</Link> stop the most light and heat. The trade-off is that the room goes dark when they are down.</p>
        <p className="text-body">Can't decide? <Link to="/products/blinds/double-roller-blinds" className="underline">Double roller blinds</Link> give you both on one bracket: a sunscreen for the day and a blockout for the evening or a hot afternoon.</p>
        <p className="text-body">Inside blinds help, but they work after the sun has already warmed the glass. Outside-mounted blinds and external options stop more heat, because they block the sun before it reaches the window. If a room still bakes, our <Link to="/products/outdoor" className="underline">outdoor blinds</Link> are worth a look.</p>
        <p className="text-body">We're happy to talk through which option suits each window.</p>
      </div>
      <Button asChild variant="premium" className="mt-8">
        <a href="#roller-quote">Book a Free Measure & Quote</a>
      </Button>
    </div>
  </section>
);

export default SummerHeatSection;
