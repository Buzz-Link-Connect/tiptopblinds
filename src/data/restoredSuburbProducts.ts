export interface RestoredSuburbProduct {
  suburb: string;
  product: string;
  name: string;
  productHref: string;
  description: string;
  introduction: string;
  sections: { heading: string; paragraphs: string[] }[];
  project: { href: string; name: string; image: string; note: string };
  faqs: { question: string; answer: string }[];
}

// Historic wording checked against b51b57a^:SuburbProductPage and
// suburbSeoContent. Retain factual product passages, not unsupported local
// popularity, pricing or customer claims. New local advice is explicit below.
export const restoredSuburbProducts: RestoredSuburbProduct[] = [
  {
    suburb: "springvale", product: "sheer-curtains", name: "Sheer Curtains", productHref: "/products/curtains/sheer-curtains",
    description: "Sheer curtains in Springvale 3171 for bay windows and daytime privacy. Compare fabrics at our Clayton showroom or book a free measure & quote.",
    introduction: "Invite natural light into your Springvale home while maintaining elegant daytime privacy with our premium sheer curtains.",
    sections: [
      { heading: "Sheers for bay windows and changing light", paragraphs: [
        "A bay window needs more than a fabric choice. The track has to follow the window shape, and the curtain needs room to move past corners without catching. Our sheer curtain range includes curved tracks and bay-window solutions, so we can assess the whole opening rather than treating each pane as a separate window.",
        "For a Springvale room where you want daylight without leaving the glass bare, a sheer layer softens the view and filters light. During your measure we can look at the window angles, the space above the frame and where the curtains will sit when open. These details help keep the finished curtain easy to use.",
      ] },
      { heading: "Choose the fabric and the night-time layer together", paragraphs: [
        "Sheer curtains soften harsh sunlight, while keeping your Springvale home feeling bright, open, and connected to the outdoors. The main product page shows S-fold curtains, linen, linen blends and linen-look fabrics. Seeing samples against your room's light helps you compare their texture and transparency rather than choosing from a photograph alone.",
        "Sheers are for daytime light and privacy; they are not a substitute for a blockout treatment at night. If the room also needs darkness, we can discuss a separate blockout curtain or roller blind. Planning both layers together lets us check the track space and avoid a finish that feels crowded around the bay.",
      ] },
    ],
    project: { href: "/projects/glen-waverley", name: "Glen Waverley motorised curtains project", image: "/projects/glen-waverley/hero.jpg", note: "Our documented Glen Waverley home includes motorised sheers and a six-metre void curtain. It is the closest listed project location to Springvale; it is not a Springvale installation or a bay-window example." },
    faqs: [
      { question: "Can you measure sheer curtains for a Springvale bay window?", answer: "Yes. Book a free measure and quote so we can check the bay shape, track position and space for the fabric. Curved tracks and bay-window solutions are part of our sheer curtain range." },
      { question: "Do sheer curtains give night-time privacy?", answer: "Sheers filter daylight, but a separate blockout layer is the better choice when you need darkness and privacy at night. We can plan both layers during the same visit." },
      { question: "Where can I compare sheer fabrics near Springvale?", answer: "Visit our Clayton showroom at 46–50 Buckland Street. The existing Springvale page places it approximately 4 km away; the actual trip depends on your starting point and route." },
    ],
  },
  {
    suburb: "bentleigh", product: "roller-blinds", name: "Roller Blinds", productHref: "/products/blinds/roller-blinds",
    description: "Roller blinds in Bentleigh 3204 with sheer, light-filtering and blockout options. Visit our Clayton showroom or book a free in-home measure & quote.",
    introduction: "Our custom roller blinds deliver clean lines, exceptional light control, and effortless operation.",
    sections: [
      { heading: "Compare sheer blinds with blockout fabrics", paragraphs: [
        "Sleek and versatile, our roller blinds offer a clean, minimalist aesthetic with excellent light control. Available in a stunning range of fabrics from sheer to complete blockout, they're the perfect solution for modern Australian homes.",
        "For a Bentleigh living room, the useful question is how much of the view and daylight you want to keep. A sheer or light-filtering roller fabric serves a different purpose from a blockout fabric. We can hold samples against the window during a free measure so you can see the difference in the room where the blind will be used.",
        "If you are looking for sheer blinds rather than fabric curtains, start with the roller blind fabric range. If you want softness around the window as well, a roller blind can sit behind a curtain. We will check the opening and clearance before recommending the arrangement.",
      ] },
      { heading: "A showroom visit before your home measure", paragraphs: [
        "Bentleigh's existing service profile places our Clayton showroom approximately 6 km away. You can compare working displays at 46–50 Buckland Street, then book a measure at home to check the sizes and installation details. A showroom sample is useful for narrowing your options, but the final choice should suit your own window and light.",
        "Roller blinds are available with motorisation and smart-home integration, alongside chain-free and cord-free options. Ask us to show you how each control works. For several windows in one room, the way you operate the blinds is just as important as the colour of the fabric.",
      ] },
    ],
    project: { href: "/projects/highett", name: "Highett townhouse curtains project", image: "/projects/highett-townhouses/highett-townhouses-8.jpg", note: "The closest listed project location to Bentleigh is Highett. This documented townhouse project shows S-fold sheers and double curtains, not a claimed Bentleigh roller-blind installation. It is useful if you are considering a softer curtain layer as well." },
    faqs: [
      { question: "Can I see sheer roller fabrics before choosing for my Bentleigh home?", answer: "Yes. Compare fabrics at our Clayton showroom or book a free in-home measure and quote to look at suitable samples against your own windows." },
      { question: "Can roller blinds be fitted behind curtains?", answer: "Yes, subject to the space available at the window. We check the blind, track and fabric clearance during the measure so the layers can work together." },
      { question: "Do you offer motorised roller blinds in Bentleigh?", answer: "Yes. Our roller range includes motorisation and smart-home integration. We can explain the control options and check the installation requirements during your quote." },
    ],
  },
  {
    suburb: "moorabbin", product: "roller-blinds", name: "Roller Blinds", productHref: "/products/blinds/roller-blinds",
    description: "Custom roller blinds in Moorabbin 3189 for living rooms, bedrooms and offices. Compare controls in Clayton and book your free measure & quote.",
    introduction: "Our roller blinds are available in sunscreen, light-filtering, and complete blockout fabrics.",
    sections: [
      { heading: "Choose a fabric for each room, not just a colour", paragraphs: [
        "A Moorabbin bedroom and a home office do not always need the same blind. In a bedroom you may want a blockout fabric; at a desk you may want filtered light rather than a dark room. Our roller blind range lets you choose the fabric for the job while keeping a simple, consistent finish across the house.",
        "The existing product range includes smooth, quiet operation, custom sizing and a choice of sheer, translucent and blockout fabrics. A free measure gives us the chance to check each opening, discuss privacy and look at how the window is used. We can then explain which options suit the rooms you are updating.",
        "Do not judge room darkening from the fabric alone. The fit and installation position matter too. We look at the frame and surrounding space before confirming the size, so the quote relates to the actual opening rather than a standard off-the-shelf width.",
      ] },
      { heading: "Check controls and installation at the same time", paragraphs: [
        "Motorisation can make daily operation easier, while chain-free and cord-free options are available for child safety. Our main roller blind page explains these choices. During a Moorabbin appointment, ask us to compare the controls and check any installation requirements before you decide.",
        "The existing Moorabbin service profile lists our Clayton showroom approximately 7 km away. At 46–50 Buckland Street you can see working window furnishings and compare materials in person. If you prefer to start at home, the free measure and quote brings the discussion to the rooms you want to improve.",
      ] },
    ],
    project: { href: "/projects/highett", name: "Window furnishings in Highett townhouses", image: "/projects/highett-townhouses/highett-townhouses-8.jpg", note: "Highett is the closest location in our listed project collection to Moorabbin. The project features S-fold sheers and double curtains across two townhouses. It shows our curtain work nearby, without presenting it as a Moorabbin roller-blind project." },
    faqs: [
      { question: "Can you quote for just one Moorabbin room?", answer: "Yes. Book a free measure and quote for the windows you want to update. We can compare fabric, fit and operation for that room." },
      { question: "What roller blind options suit a home office?", answer: "Our range includes sheer, light-filtering and blockout fabrics. The choice depends on glare, privacy and how much daylight you want, which we can discuss at your window." },
      { question: "Where is the showroom for Moorabbin customers?", answer: "Our factory and showroom is at 46–50 Buckland Street, Clayton. The existing Moorabbin profile lists approximately 7 km; your route and starting address affect the trip." },
    ],
  },
  {
    suburb: "burwood-east", product: "vertical-blinds", name: "Vertical Blinds", productHref: "/products/blinds/vertical-blinds",
    description: "Vertical blinds in Burwood East 3151 for wide windows and sliding doors. See fabrics and track options in Clayton or book a free measure & quote.",
    introduction: "Ideal for sliding doors and large windows, vertical blinds offer excellent light control and a contemporary look. Our collection features premium fabrics and smooth operating mechanisms.",
    sections: [
      { heading: "Plan the vanes around the door opening", paragraphs: [
        "For a Burwood East sliding door, first think about how people move through the opening. The blind needs a clear place to gather when open, as well as a useful position when you want privacy. A measure at home lets us look at the door, nearby furniture and the space along the track before settling on the layout.",
        "Our vertical blinds use a smooth, quiet track system and vanes that rotate through 180 degrees for light control. You can change the angle of the vanes without moving the whole blind away from the glass. This makes the light setting different from simply choosing between fully open and fully closed.",
      ] },
      { heading: "Compare fabric and hard-surface options", paragraphs: [
        "The existing vertical blind range includes fabric, PVC and aluminium options. It also lists vanes that can be linked or unlinked as needed. We can explain the differences during your quote, including how the material feels and how the blind will be maintained.",
        "Burwood East's existing profile places our Clayton showroom approximately 9 km away. Visit 46–50 Buckland Street to compare window furnishings, or book a free measure and quote at your property. We will check the width, drop and track position rather than relying on the general description of a wide window.",
        "If you are choosing for both a sliding door and smaller windows, discuss them together. Vertical blinds are specifically suited to wide openings and doors; another product may be more useful elsewhere. The aim is a practical arrangement for each opening, not a single style forced onto every window.",
      ] },
    ],
    project: { href: "/projects/glen-waverley", name: "Glen Waverley window furnishings project", image: "/projects/glen-waverley/hero.jpg", note: "Our nearest listed project location to Burwood East is Glen Waverley. This home uses motorised sheers and roller blinds with a six-metre void. It is a real nearby example of planning window furnishings, not a vertical-blind installation in Burwood East." },
    faqs: [
      { question: "Are vertical blinds suitable for Burwood East sliding doors?", answer: "Vertical blinds are designed for sliding doors and wide windows. We measure the opening and check where the vanes will gather so the layout suits your access." },
      { question: "Can I adjust light without opening the whole blind?", answer: "Yes. The vanes rotate through 180 degrees, letting you change their angle for light control while the blind remains across the window." },
      { question: "What vertical blind materials can I compare?", answer: "The existing range includes fabric, PVC and aluminium. Ask us about the material, track and linked or unlinked vane options during your free measure and quote." },
    ],
  },
  {
    suburb: "dandenong", product: "sheer-curtains", name: "Sheer Curtains", productHref: "/products/curtains/sheer-curtains",
    description: "Sheer curtains in Dandenong 3175 with S-fold, linen and layered options. Visit our Clayton showroom or arrange a free measure & quote at home.",
    introduction: "Invite natural light into your Dandenong home while maintaining elegant daytime privacy with our premium sheer curtains.",
    sections: [
      { heading: "Daytime softness without leaving the glass bare", paragraphs: [
        "Sheer curtains let you keep a softer layer across the glass while daylight enters the room. For a Dandenong living or dining space, we can compare the fabric's transparency and texture at the window. That makes it easier to judge the feel of the room than selecting a colour from a small image.",
        "The main sheer curtain range includes S-fold headings, pure linen, linen blends and linen-look fabrics. Each gives a different finish. During a free measure, we can also check whether a ceiling-mounted or wall-mounted track suits the opening and how much space is available for the curtains to gather.",
      ] },
      { heading: "Combine sheers and blinds for different times of day", paragraphs: [
        "A sheer layer and a blockout treatment do different jobs. Sheers filter daylight; a separate blockout curtain or roller blind can provide the darker setting you want at night. If you are updating several Dandenong rooms, the best combination may change between a bedroom, a living area and a study.",
        "Plan both layers before installation so the track and blind have enough room. Our double-curtain and roller-blind ranges provide options to discuss alongside the sheer fabric. We can assess the frame, the drop and the way you use the room before preparing a quote.",
        "The existing Dandenong service profile places our Clayton factory and showroom approximately 10 km away. You can compare fabrics at 46–50 Buckland Street, or begin with a free measure and quote at home. We supply and install from Clayton; this is not a separate Dandenong shop address.",
      ] },
    ],
    project: { href: "/projects/glen-waverley", name: "Motorised sheers in Glen Waverley", image: "/projects/glen-waverley/hero.jpg", note: "Glen Waverley is the closest location among our listed projects to Dandenong. Its documented home combines motorised sheers and roller blinds, including a six-metre void curtain. The photos belong to that Glen Waverley project, not a Dandenong installation." },
    faqs: [
      { question: "Can I combine sheer curtains and blinds in Dandenong?", answer: "Yes. We can plan a sheer curtain with a separate roller blind, or discuss a double-curtain setup. The measure checks the space needed for both layers." },
      { question: "Which sheer fabrics can I see?", answer: "Our sheer range includes linen, linen blends and linen-look fabrics with S-fold and other heading options. Compare samples at the Clayton showroom or during your home consultation." },
      { question: "Is there a separate Tiptop Blinds shop in Dandenong?", answer: "Our factory and showroom is in Clayton at 46–50 Buckland Street. We offer free in-home measure and quote appointments in Dandenong, so you can start at home instead of visiting." },
    ],
  },
  {
    suburb: "springvale", product: "roman-blinds", name: "Roman Blinds", productHref: "/products/curtains/roman-blinds",
    description: "Roman blinds in Springvale 3171 with tailored fabric folds and lining options. Compare styles at our Clayton showroom and book a free measure & quote.",
    introduction: "Bring elegance and warmth to your Springvale home with our custom roman blinds.",
    sections: [
      { heading: "Fabric folds with a tailored window finish", paragraphs: [
        "Elegant and sophisticated, roman blinds fold into beautiful horizontal pleats when raised. They combine the softness of curtains with the practicality of blinds, adding warmth to any interior.",
        "For a Springvale room where you like fabric but want it to stay within a more defined window treatment, a Roman blind is worth comparing with a curtain. The folds are part of the finished look, so the fabric and the space above the opening should be considered together. We can check both during your free measure.",
        "The existing Roman blind range includes lined and unlined options, blockout and sheer fabrics, and motorisation compatibility. Rather than assuming every room needs the same lining, discuss whether the opening needs filtered light or a darker setting and how the blind will be used each day.",
      ] },
      { heading: "Look at samples against your own window", paragraphs: [
        "A textured fabric can look different when gathered into folds than it does laid flat. Our main Roman blind page explains the tailored fabric approach. A showroom visit lets you compare window furnishings before you arrange the final measure; a home appointment lets us relate the choice to your existing room.",
        "The original Springvale profile lists our Clayton showroom approximately 4 km away. At 46–50 Buckland Street you can explore materials, then ask for a free in-home measure and quote. We confirm the measurements and installation details for your particular opening, whether you are updating a living room, bedroom or feature window.",
      ] },
    ],
    project: { href: "/projects/glen-waverley", name: "Glen Waverley curtains and blinds project", image: "/projects/glen-waverley/hero.jpg", note: "Our nearest listed project location to Springvale is Glen Waverley. The home features motorised sheers and roller blinds. It gives you a genuine example of our window-furnishing work, but is not presented as a Roman-blind project or a Springvale customer story." },
    faqs: [
      { question: "How do Roman blinds look when raised?", answer: "Roman blinds gather into horizontal fabric folds when raised. The fabric choice affects their appearance, so it is useful to compare materials before deciding." },
      { question: "Are lined and unlined Roman blinds available in Springvale?", answer: "Yes. The existing range includes lined and unlined options, as well as blockout and sheer fabrics. We can discuss the light and privacy you want during your quote." },
      { question: "Can you measure Roman blinds at my Springvale home?", answer: "Yes. Book a free in-home measure and quote so we can check the opening, fabric choice and installation position before confirming your made-to-measure blind." },
    ],
  },
  {
    suburb: "burwood", product: "venetian-blinds", name: "Venetian Blinds", productHref: "/products/blinds/venetian-blinds-melbourne-guide",
    description: "Venetian blinds in Burwood 3125 with timber, aluminium and PVC choices. Compare slat control at our Clayton showroom or book a free measure & quote.",
    introduction: "Add timeless sophistication to your Burwood home with our premium venetian blinds.",
    sections: [
      { heading: "Tilt the slats to manage light and privacy", paragraphs: [
        "Classic and timeless, our venetian blinds feature horizontal slats that tilt to give you precise control over light and privacy. Choose from premium timber, aluminium, or PVC options.",
        "For a Burwood window where you want to change the light throughout the day, the adjustable slats are the key feature. You can alter their angle without lifting the whole blind. During a measure we can discuss the view, privacy and access to the window, then look at the position and size that suit the opening.",
        "The main Venetian comparison guide explains how timber, aluminium and PVC differ. Start with the room: a living space and a wet area have different needs. The existing range includes moisture-resistant options for wet areas, but material selection still needs to suit the particular room and conditions.",
      ] },
      { heading: "Choose the material with the room in mind", paragraphs: [
        "Timber gives a different finish from aluminium, while PVC is another choice to compare. Colours, cleaning and the feel of the slats all matter alongside the look. Our guide puts the materials side by side so you can narrow your options before an appointment.",
        "Burwood's original service profile places the Clayton showroom approximately 8 km away. Visit us at 46–50 Buckland Street to compare window furnishings in person, or book a free measure and quote at home. We can check the opening and explain the suitable materials without assuming every window in the house needs the same product.",
      ] },
    ],
    project: { href: "/projects/glen-iris", name: "Glen Iris custom-home window furnishings", image: "/projects/glen-iris/hero.jpg", note: "Glen Iris is the nearest listed project location to Burwood. This documented custom home features motorised sheers, roller blinds and bathroom shutters. It is a real nearby project, not a claim that these photos show Venetian blinds in Burwood." },
    faqs: [
      { question: "Which Venetian blind materials can I choose in Burwood?", answer: "Our range includes timber, aluminium and PVC. The Melbourne Venetian comparison guide explains the differences, and we can discuss the room's needs during your measure." },
      { question: "Can Venetian blinds provide privacy without blocking all daylight?", answer: "Yes. Their horizontal slats tilt to adjust light and privacy, so you can change the setting without raising the entire blind." },
      { question: "Are Venetian blinds suitable for a bathroom?", answer: "The range includes moisture-resistant options for wet areas. Ask us to confirm the appropriate material for your specific bathroom during a free measure and quote." },
    ],
  },
];

export const restoredSuburbProductPaths = restoredSuburbProducts.map((p) => `/service-areas/${p.suburb}/${p.product}`);
export const getRestoredSuburbProduct = (suburb: string, product: string) => restoredSuburbProducts.find((p) => p.suburb === suburb && p.product === product);