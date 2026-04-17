import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import ProjectImageCollage, { CollageImage } from "@/components/projects/ProjectImageCollage";

// Dropbox direct-image helper: convert ?dl=0 → ?raw=1
const dbx = (url: string) => url.replace(/\?dl=0$/, "?raw=1").replace("&dl=0", "&raw=1");

const HERO = dbx("https://www.dropbox.com/scl/fi/cvki0cpr1vd1gjdnfojlq/13a-Telford-8.jpg?rlkey=m6nswo0h9rf5fbxaafsqf61x0&st=ebq73sq6&dl=0");

const facadeImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/fovhtkxwejjxx09wbdaoq/13a-Telford-7.jpg?rlkey=gg562a8zvz3b27jhmuujjxev6&st=5gsq8pxa&dl=0"), alt: "13a Telford façade view", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/h9rz5znklbri2xucw1ekv/13a-Telford-9.jpg?rlkey=od90foabawc1c4xaifdxm6a2c&st=h55wnnkt&dl=0"), alt: "Sheer curtains visible from the street", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/meb2cal8rr4pbqyr1hj7p/13a-Telford-6.jpg?rlkey=sy9s8dcyg9k99wln594qjbtug&st=xxuskb3a&dl=0"), alt: "Front entry detail", orientation: "landscape" },
];

const livingImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/hamo111nquo4kvgbe5zs1/13a-Telford-16.jpg?rlkey=cf6gscc0cm5uzmls2z5pjt132&st=g3n72rss&dl=0"), alt: "Open-plan living with S-fold sheer curtains", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/vlitnvcjkoypnk7mizo7w/13a-Telford-18.jpg?rlkey=q8nq5mhirq2qke6h1bdg83qd8&st=f755zuk5&dl=0"), alt: "Living area with black aluminium windows", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/r7l57hh1xzp7ng7wrwvav/13a-Telford-15.jpg?rlkey=f46pkuu4kzf52wmv9a6aq4p6g&st=fphblze9&dl=0"), alt: "Dining area sheer curtain detail", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/kz7meqelafnjasue6gqul/13a-Telford-12.jpg?rlkey=3kj6zcv4spod08wth3u2oma7i&st=pue1tnly&dl=0"), alt: "Kitchen with diffused natural light", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/nbw18wxxzo2a79toxrnhl/13a-Telford-13.jpg?rlkey=v68r92c2xd97zkj6kzpc2z75j&st=7pfr21mz&dl=0"), alt: "Living detail", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/fyekuwiplc3j8qcbwsnkj/13a-Telford-10.jpg?rlkey=muvobjv5syctad7lu4xuera2j&st=02m0v0b3&dl=0"), alt: "Joinery and curtain stack", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/ngfizqsrrccxh2adj0a4o/13a-Telford-17.jpg?rlkey=7sqmj2obquefnddrunlu5gyh2&st=g7krmufa&dl=0"), alt: "Living perspective", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/bvfw16viumcv163optrh3/13a-Telford-20.jpg?rlkey=0uahsa6a7kq85ivwrosa4djvu&st=nz7vowfm&dl=0"), alt: "Open-plan area overview", orientation: "landscape" },
];

const masterImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/k1hxz6u0hyry1kcaplp1h/13a-Telford-26.jpg?rlkey=xshd66dd49ne9d3udeq802f5p&st=8uqxjqmt&dl=0"), alt: "Master bedroom double curtain system", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/18v3wl8y5450u58tcr35d/13a-Telford-27.jpg?rlkey=43ee8t8c2qgmsa1d38xnygvom&st=kyqerigb&dl=0"), alt: "Master suite sheer + blockout detail", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/lklywiovu3ygk9u9dii5t/13a-Telford-25.jpg?rlkey=n7subrbv8vw8p1tlox83xk330&st=ylauxnl8&dl=0"), alt: "Master bedroom interior", orientation: "landscape" },
];

const consistencyImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/5k7mbslb6c9klpdqmy1yg/13a-Telford-30.jpg?rlkey=g3etgyymlzuuvuvzfelk3f6ln&st=ojqjm3gg&dl=0"), alt: "Bedroom with wall-to-wall sheer curtain", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/eai8ozbpw48e4htj9rqiz/13a-Telford-28.jpg?rlkey=6ft21d435ugxxb1d7hjsko14h&st=64ewoxs8&dl=0"), alt: "Retreat space sheer curtain", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/ctfrxno15oemchz53aq6t/13a-Telford-1.jpg?rlkey=6o9w8xz1og7rubi2un4go0zir&st=oygaam74&dl=0"), alt: "Bedroom with highlight window and sheer", orientation: "landscape" },
];

const bathroomImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/2ncrc80myyhy5ungypndn/13a-Telford-5.jpg?rlkey=o6mdqhp1w8gkhypw8ox0a2wnx&st=3nz2l3aw&dl=0"), alt: "Bathroom finishes", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/1dwjkjjv9hhp61hiunn6h/13a-Telford-4.jpg?rlkey=4kis82ksohzqpict5j7buukjs&st=mqpd8sw1&dl=0"), alt: "Wet area design detail", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/g0rwao8eqi0vxinhzihns/13a-Telford-22.jpg?rlkey=6zl1caydrpupt8mirx7430p2p&st=qx91zu8m&dl=0"), alt: "Bathroom fixtures", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/84xzyb9r6hi8akcarmfh5/13a-Telford-29.jpg?rlkey=65fwyrrnxkh6aathlyytdb38b&st=hhutbhvk&dl=0"), alt: "Bathroom interior", orientation: "landscape" },
];

const outdoorImages: CollageImage[] = [
  { src: dbx("https://www.dropbox.com/scl/fi/esaxt8xqc7eqw0sos4bi7/13a-Telford-32.jpg?rlkey=uaefgvxn8wt2rcpv0rt9460ey&st=n8v74uon&dl=0"), alt: "Covered alfresco area", orientation: "landscape" },
  { src: dbx("https://www.dropbox.com/scl/fi/kn6olgfpn4mmqkeh815g1/13a-Telford-34.jpg?rlkey=7ug6ecwh6ppr7ne4ljw2arbiw&st=y4zho24l&dl=0"), alt: "Garden and outdoor entertaining", orientation: "landscape" },
];

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="heading-section text-foreground mb-6"
  >
    {children}
  </motion.h2>
);

const Body = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="text-body mb-6"
  >
    {children}
  </motion.p>
);

const TelfordHighettPage = () => {
  useEffect(() => {
    document.title = "13a Telford Highett | Boutique Townhouse Project | Tiptop Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "13a Telford Highett — a boutique two-townhouse development showcasing premium S-fold sheer curtains, double curtain systems and refined window furnishings by Tiptop Blinds.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "13a Telford Highett | Tiptop Blinds Project");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "A premium boutique townhouse development in Highett featuring tailored sheer curtains, double curtain systems and refined window furnishings throughout.");
  }, []);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative w-full overflow-hidden h-[60vh] md:h-[85vh]">
        <img
          src={HERO}
          alt="13a Telford Highett — boutique townhouse development"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 lg:px-8 pb-12 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="label-uppercase block mb-4 text-white/80">Residential Project</span>
              <h1 className="heading-display text-white">
                13a Telford <em className="font-serif not-italic">Highett</em>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <Body>
              A boutique development of two high-end, contemporary townhouses, this project was designed to deliver a refined, turnkey living experience. Every detail was carefully considered—from architectural finishes to interior styling—with window furnishings playing a key role in elevating both aesthetics and functionality.
            </Body>
            <Body>
              The developer, who built the homes to live in one and sell the other, invested in premium, design-led solutions throughout. The result is a cohesive, luxurious feel where each space is enhanced by thoughtful light control, privacy, and visual softness.
            </Body>
          </div>
        </div>
      </section>

      {/* A COHESIVE STREET PRESENCE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>A Cohesive Street Presence</SectionHeading>
            <Body>
              From the façade, a consistent and elegant look is achieved through sheer curtains visible across every window. This creates a soft, inviting exterior while maintaining privacy and allowing natural light to filter through.
            </Body>
          </div>
          <ProjectImageCollage images={facadeImages} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In the master bedrooms of both Townhouse A and Townhouse B, a double curtain system has been installed—however, only the sheer is visible externally. The blockout lining is cleverly designed to stack back neatly behind the plaster, preserving the clean architectural lines while delivering superior room darkening when needed.
            </Body>
          </div>
        </div>
      </section>

      {/* LIVING SPACES */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Living Spaces That Feel Larger, Lighter, and More Refined</SectionHeading>
            <Body>
              The heart of each home features a stunning open-plan living and dining area, framed by a wall-to-wall S-fold sheer curtain. Designed to recess seamlessly into the joinery, the curtain stacks away effortlessly, maintaining the integrity of the space.
            </Body>
            <Body>
              Set against striking black aluminium windows, the sheer curtain softens the architecture, diffuses natural light, and provides daytime privacy—while acting as an elegant backdrop that draws you in from the moment you step through the front door. The S-fold design enhances the sense of height and width, making the space feel even more expansive.
            </Body>
          </div>
          <ProjectImageCollage images={livingImages} />
        </div>
      </section>

      {/* MASTER SUITE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Premium Comfort in the Master Suite</SectionHeading>
            <Body>
              The master bedrooms showcase a high-end double curtain solution. A sheer curtain sits at the front, with a blockout lining curtain positioned behind it, closer to the window.
            </Body>
            <Body>
              During the day, the lining disappears neatly behind the sheer, revealing the full window and maintaining a light, open feel. At night, it delivers exceptional room darkening—offering both luxury and practicality for future homeowners.
            </Body>
          </div>
          <ProjectImageCollage images={masterImages} />
        </div>
      </section>

      {/* CONSISTENCY */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Consistency Across Every Room</SectionHeading>
            <Body>
              A seamless design language continues throughout the home. The retreat and additional bedrooms are all fitted with wall-to-wall sheer curtains, creating a calm and cohesive aesthetic.
            </Body>
            <Body>
              In one bedroom featuring fluted glass for built-in privacy, a customised approach was taken. Instead of layering products, a single lined curtain was installed—using the same sheer fabric, backed with blockout lining on one track. This maintains visual consistency with the rest of the home while avoiding unnecessary bulk.
            </Body>
          </div>
          <ProjectImageCollage images={consistencyImages} />
          <div className="max-w-[800px] mx-auto text-center mt-12">
            <Body>
              In one of the bedrooms, a wall-to-wall sheer curtain was used despite the narrow highlight window, creating a softer aesthetic that makes the space feel larger and more refined. A blockout roller blind sits behind, providing privacy and room darkening at night.
            </Body>
          </div>
        </div>
      </section>

      {/* BATHROOMS */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Considered Detail in Every Wet Area</SectionHeading>
            <Body>
              The fully appointed bathrooms and wet areas in this beautiful development have been thoughtfully designed with a focus on quality, comfort, and timeless style. While there are no window furnishings in these spaces, the carefully selected finishes, fixtures, and layout details make them a standout feature worth highlighting.
            </Body>
          </div>
          <ProjectImageCollage images={bathroomImages} />
        </div>
      </section>

      {/* OUTDOOR */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center mb-12">
            <SectionHeading>Indoor–Outdoor Connection</SectionHeading>
            <Body>
              The outdoor spaces are designed to seamlessly extend the living areas, with a covered alfresco creating a comfortable indoor-outdoor connection. Flowing from the main living zone into the garden, these areas offer a perfect balance of relaxation and functionality for everyday living and entertaining.
            </Body>
          </div>
          <ProjectImageCollage images={outdoorImages} />
        </div>
      </section>

      {/* TIPTOP DIFFERENCE */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-[800px] mx-auto text-center">
            <SectionHeading>The Tiptop Difference</SectionHeading>
            <Body>
              This project is a showcase of how thoughtful window furnishings can transform a space—enhancing architecture, improving liveability, and adding tangible value to a property.
            </Body>
            <Body>
              From façade consistency to tailored solutions in each room, every detail was designed to complement the home and deliver a premium finish worthy of a high-end development.
            </Body>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Transform Your Space
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a complimentary in-home consultation with our design experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/projects/residential">View More Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": "13a Telford Highett",
        "description": "A boutique two-townhouse development in Highett featuring premium S-fold sheer curtains, double curtain systems and refined window furnishings throughout.",
        "image": HERO,
        "url": "https://tiptopblinds.lovable.app/projects/residential/13a-telford-highett",
        "author": { "@type": "Organization", "name": "Tiptop Blinds" }
      })}} />
    </Layout>
  );
};

export default TelfordHighettPage;
