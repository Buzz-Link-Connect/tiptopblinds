// Learning Centre topics follow the "Big 5" from Marcus Sheridan's Endless Customers:
// cost, problems, comparisons, reviews and best-of. Titles mirror the blog catalogue
// (see learningCentre.test.ts) so this page never imports the full article bodies.
export interface LearningArticle { slug: string; title: string; readTime: number }
export interface LearningTopic { id: string; label: string; question: string; intro: string; articles: LearningArticle[] }

export const learningTopics: LearningTopic[] = [
  {
    "id": "cost",
    "label": "Cost & pricing",
    "question": "What will it cost?",
    "intro": "Honest price ranges and what changes them, so you can plan before anyone visits.",
    "articles": [
      {
        "slug": "roller-blinds-cost-melbourne",
        "title": "How Much Do Roller Blinds Cost in Melbourne? (2026 Price Guide)",
        "readTime": 4
      },
      {
        "slug": "outdoor-blinds-cost-melbourne",
        "title": "How Much Do Outdoor Blinds Cost in Melbourne? (2026 Price Guide)",
        "readTime": 6
      },
      {
        "slug": "folding-arm-awnings-pricing-melbourne",
        "title": "What Factors Affect the Pricing of Folding Arm Awnings in Melbourne",
        "readTime": 5
      },
      {
        "slug": "are-motorised-blinds-curtains-worth-it",
        "title": "Are Motorised Blinds and Curtains Worth It?",
        "readTime": 2
      },
      {
        "slug": "motorised-outdoor-blinds-awnings-worth-it",
        "title": "Are Motorised Outdoor Blinds and Awnings Worth It?",
        "readTime": 6
      }
    ]
  },
  {
    "id": "problems",
    "label": "Problems & fixes",
    "question": "What could go wrong?",
    "intro": "Heat, cold, glare, wind and wiring — the common problems, and how we solve them.",
    "articles": [
      {
        "slug": "roller-blinds-keep-heat-out",
        "title": "Do Roller Blinds Keep Heat Out? Beating Summer Glare & Heat in Melbourne",
        "readTime": 4
      },
      {
        "slug": "best-window-covering-cold-bedroom",
        "title": "What's the Best Window Covering for a Cold Bedroom?",
        "readTime": 2
      },
      {
        "slug": "outdoor-blinds-western-sun-heat",
        "title": "Best Outdoor Blinds for Western Sun: Beating Melbourne's Afternoon Heat",
        "readTime": 6
      },
      {
        "slug": "outdoor-blinds-wind-rain-melbourne",
        "title": "Do Outdoor Blinds Stop Wind and Rain? A Melbourne Weather Guide",
        "readTime": 6
      },
      {
        "slug": "do-motorised-blinds-need-power-points",
        "title": "Do Motorised Blinds Need Power Points Near Every Window?",
        "readTime": 2
      },
      {
        "slug": "can-motorised-blinds-save-on-heating-cooling-bills",
        "title": "Can Motorised Blinds Save on Heating and Cooling Bills?",
        "readTime": 2
      }
    ]
  },
  {
    "id": "comparisons",
    "label": "Comparisons",
    "question": "Which one is right?",
    "intro": "Side-by-side guides that weigh one option against another, plainly.",
    "articles": [
      {
        "slug": "blockout-vs-sunscreen-roller-blinds",
        "title": "Blockout vs Sunscreen Roller Blinds: Which Is Right for Your Melbourne Home?",
        "readTime": 4
      },
      {
        "slug": "roman-blinds-vs-roller-blinds",
        "title": "Roman Blinds vs Roller Blinds: What's the Difference?",
        "readTime": 2
      },
      {
        "slug": "blinds-vs-curtains-melbourne",
        "title": "Blinds vs Curtains: The Practical Choice for Melbourne Homes",
        "readTime": 5
      },
      {
        "slug": "plantation-shutters-vs-curtains",
        "title": "Are Plantation Shutters Better Than Curtains?",
        "readTime": 3
      },
      {
        "slug": "outdoor-blinds-vs-awnings",
        "title": "Outdoor Blind or Awning: Which Is Right for Your Space?",
        "readTime": 6
      },
      {
        "slug": "blockout-vs-blackout-difference",
        "title": "Blockout vs Blackout: What's the Difference?",
        "readTime": 3
      }
    ]
  },
  {
    "id": "best",
    "label": "Best for your room",
    "question": "What works best here?",
    "intro": "Our picks for tricky rooms and windows, from nurseries to voids.",
    "articles": [
      {
        "slug": "best-curtains-nursery-kids-room",
        "title": "Best Curtains for a Nursery or Kids' Room",
        "readTime": 2
      },
      {
        "slug": "best-window-furnishings-high-ceilings-void-windows",
        "title": "Best Window Furnishings for High Ceilings and Void Windows",
        "readTime": 2
      },
      {
        "slug": "best-curtains-large-windows-floor-to-ceiling",
        "title": "Best Curtains for Large Windows or Floor-to-Ceiling Glass",
        "readTime": 2
      },
      {
        "slug": "best-window-furnishing-for-bathroom",
        "title": "What's the Best Window Furnishing for a Bathroom?",
        "readTime": 2
      },
      {
        "slug": "best-blinds-curtains-for-sliding-doors",
        "title": "Best Blinds or Curtains for Sliding Doors",
        "readTime": 2
      }
    ]
  },
  {
    "id": "howto",
    "label": "How-to guides",
    "question": "How do I get started?",
    "intro": "Simple steps for measuring, choosing and layering window furnishings.",
    "articles": [
      {
        "slug": "how-to-measure-windows-for-blinds-curtains",
        "title": "How to Measure Your Windows for Blinds or Curtains",
        "readTime": 2
      },
      {
        "slug": "how-to-choose-window-treatments",
        "title": "How to Choose Window Treatments: A Melbourne Homeowner's Guide",
        "readTime": 8
      },
      {
        "slug": "curtains-and-blinds-together",
        "title": "Do Curtains and Blinds Work Well Together?",
        "readTime": 2
      }
    ]
  }
];

export interface ClientProject { id: string; name: string; location: string; type: string; products: string[]; story: string }

// Short catalogue entries link to the full, client-supplied case studies.
export const clientProjects: ClientProject[] = [
  {
    id: "brighton-6m-motorised-roller-blinds",
    name: "Architectural Home, Brighton",
    location: "Brighton",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Somfy hardwired motorisation", "Sheer curtains", "Alfresco Zipscreens"],
    story: "Tiptop Blinds installed hardwired Somfy motorised blockout roller blinds at a height of 6 metres in a Brighton architectural home. Made in Shaw Palm Beach Blockout, colour Dusk, with black brackets and bottom rails, the blinds are synchronised to rise and lower in unison, with Molex cabling coordinated during construction.",
  },
  {
    id: "mount-waverley-replace-vertical-blinds-with-roller-blind",
    name: "Vertical Blinds to Roller Blind, Mount Waverley",
    location: "Mount Waverley",
    type: "Residential",
    products: ["Blockout roller blind"],
    story: "In a Mount Waverley home, Tiptop Blinds replaced dated vertical blinds with a single custom-made blockout roller blind spanning the whole doorway. Made in Shaw Vibe Blockout, colour Ice, and chain-operated, it gives sun protection, room darkening and night-time privacy with a clean, minimalist look.",
  },
  {
    id: "oakleigh-replace-venetian-blinds-with-roller-blind",
    name: "Venetian Blinds to Roller Blind, Oakleigh",
    location: "Oakleigh",
    type: "Residential",
    products: ["Blockout roller blind"],
    story: "In an Oakleigh bedroom, Tiptop Blinds replaced dated aluminium Venetian blinds with a single custom-made blockout roller blind fitted neatly inside the window reveal. Made in Shaw Vibe Blockout, colour Pure, it improves room darkening and night-time privacy with a clean, minimalist look.",
  },
  {
    id: "marmont-bar-crown",
    name: "Marmont Bar, Crown Melbourne",
    location: "Southbank",
    type: "Hospitality",
    products: ["Motorised roller blinds", "Somfy motorisation", "Textyle Jersey Light Filtering fabric"],
    story: "At Marmont in Crown Melbourne, Southbank, Tiptop Blinds manufactured and installed custom motorised roller blinds for windows over 4 metres high. Textyle’s Jersey Light Filtering fabric in Organic softens daylight and reduces glare, while Somfy motors let staff adjust the blinds at the touch of a button. Commercial-grade tubes and anodised aluminium base rails provide reliable operation and a clean finish for the restaurant and bar.",
  },
  {
    id: "balwyn-north-residence",
    name: "Balwyn North Residence",
    location: "Balwyn North · Story Built & Karavasil Architects",
    type: "Residential",
    products: ["Motorised roller blinds", "Recessed pelmets", "Light-filtering fabric"],
    story: "Tiptop Blinds installed custom motorised roller blinds throughout a Balwyn North home designed by Karavasil Architects and built by Story Built. The blinds use Shaw Linesque Light Filtering fabric in Owl and sit inside recessed pelmets, so they disappear completely when raised.",
  },
  {
    id: "ravenhall-office",
    name: "Commercial Office, Ravenhall",
    location: "Ravenhall",
    type: "Commercial",
    products: ["Motorised sunscreen roller blinds", "Textyle Vivid Shade sunscreen in Charcoal", "Hardwired motorisation"],
    story: "Tiptop Blinds installed motorised sunscreen roller blinds in Textyle Vivid Shade, colour Charcoal, for a Qanstruct office in Ravenhall. The dark mesh cuts sun, heat and glare while keeping clear views outside, including blinds above a staircase that are hardwired so they never need recharging.",
  },
  {
    id: "malvern-retrofit-motorised-roller-blinds",
    name: "Retrofitted Motorised Roller Blinds, Malvern",
    location: "Malvern",
    type: "Residential",
    products: ["Retrofitted Acmeda battery motors", "Sunscreen roller blinds"],
    story: "Tiptop Blinds upgraded the existing sunscreen roller blinds in an east-facing Malvern study with rechargeable Acmeda battery motors. No hardwiring was needed and the blinds didn't have to be replaced — the homeowner now raises and lowers them at the touch of a button once the morning glare has passed.",
  },
  {
    id: "caulfield-motorised-blockout-roller-blinds-sheer-curtains",
    name: "Teal Architects Renovation, Caulfield",
    location: "Caulfield",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Linked roller blinds", "Sheer curtains", "Custom curved curtain tracks", "Acmeda battery motors"],
    story: "For a Teal Architects renovation in Caulfield, Tiptop Blinds installed motorised blockout roller blinds in Shaw Linesque Blanco and sheer curtains in Nettex Bali Pearl across the master bedroom, living room, TV room and formal sitting room. Highlights include linked blinds on one 10-channel remote and custom-bent curtain tracks that follow a curved window.",
  },
  {
    id: "cremorne-office-motorised-double-roller-blinds",
    name: "Inscape Office, Cremorne",
    location: "Cremorne",
    type: "Commercial",
    products: ["Motorised double roller blinds", "Linked roller blind systems", "Motorisation"],
    story: "Tiptop Blinds installed fully motorised double roller blinds at Inscape's new Cremorne offices. Charcoal sunscreen blinds sit in front of charcoal blockout blinds, linked across the wall-to-wall, floor-to-ceiling glazing with no chains between them, so staff can move between skyline views and room darkening at the touch of a button.",
  },
  {
    id: "elsternwick-heritage-home-motorised-roller-blinds",
    name: "Victorian Heritage Home, Elsternwick",
    location: "Elsternwick",
    type: "Residential",
    products: ["Motorised blockout roller blinds", "Linked roller blind systems", "Hardwired motorisation"],
    story: "In a renovated Victorian heritage home in Elsternwick, Tiptop Blinds installed hardwired motorised blockout roller blinds across a north-west-facing extension overlooking the pool. Made in Basford Brands Bond, colour Linen, with drops over 3 metres and linked across the large glazing, the blinds keep out heat and glare and disappear when raised to keep the pool view open.",
  },
  {
    id: "hawthorn-roman-blinds-motorised-roller-blinds",
    name: "Architectural Home, Hawthorn",
    location: "Hawthorn",
    type: "Residential",
    products: ["Motorised light filtering roller blinds", "Roman blinds", "Motorisation"],
    story: "For a Paul Pianezze Architects home in Hawthorn, Tiptop Blinds installed hardwired motorised roller blinds in Textyle Balmoral Light Filtering White on the high windows of the entrance void. Through the living, dining and meals areas, Textyle Balmoral Blockout Roman blinds in Concrete are layered in front of roller blinds.",
  },
  {
    id: "caulfield-north-architectural-new-build-roller-blinds",
    name: "Architectural New Build, Caulfield North",
    location: "Caulfield North",
    type: "Residential",
    products: ["Double roller blinds", "Motorised roller blinds", "Sheer curtains"],
    story: "In a new Caulfield North home designed by Teal Architects, Tiptop Blinds supplied and installed chain-operated double roller blinds in the bedrooms and motorised roller blinds behind sheer curtains in the sitting room and family meals area. The fabrics are Shaw Linesque Almond blockout, Gracetech White sunscreen and Warwick Burano Eggshell sheers, with Molex cables installed during construction.",
  },
  {
    id: "bay-window-blockout-roller-blinds",
    name: "Blockout Roller Blinds for a Bay Window",
    location: "Melbourne",
    type: "Residential",
    products: ["Blockout roller blinds"],
    story: "For a bay window in a Melbourne home, Tiptop Blinds manufactured and installed five individual chain-operated blockout roller blinds, precisely measured to follow the contours of the bay. Made in Shaw Vibe Blockout, colour Cloud, they provide room darkening and night-time privacy, with flexible light control across all five windows.",
  },
  {
    id: "glen-iris-early-learning-centre-blockout-roller-blinds",
    name: "Early Learning Centre, Glen Iris",
    location: "Glen Iris",
    type: "Commercial",
    products: ["Blockout roller blinds"],
    story: "Tiptop Blinds manufactured and installed custom-made blockout roller blinds for an early learning centre in Glen Iris. Made in Shaw Vibe Blockout, colour Orient, the dark blinds complement the black window frames and let educators adjust natural light through the day for learning, play and rest.",
  },
  {
    id: "caulfield-north-black-motorised-blockout-roller-blinds",
    name: "Black Motorised Blockout Roller Blinds, Caulfield North",
    location: "Caulfield North",
    type: "Residential",
    products: ["Motorised blockout roller blinds"],
    story: "In an architectural home in Caulfield North, Tiptop Blinds installed black motorised blockout roller blinds in Texstyle Cascata, colour Corvo, chosen to work with the home's Phillip Jeffries wallpaper. Powered by hardwired Acmeda motors, the blinds retract into recessed pelmets, leaving the windows and garden views clear when not in use.",
  },
  {
    id: "caulfield-double-height-entry-motorised-roller-blind",
    name: "Double-Height Entry Motorised Roller Blind, Caulfield",
    location: "Caulfield",
    type: "Residential",
    products: ["Motorised roller blind"],
    story: "In an architectural home in Caulfield, Tiptop Blinds installed a hardwired motorised roller blind on the large window above the front door of the double-height entry. No provision for motorisation had been made during construction, so our electrician arranged the wiring after the build. The fabric is Shaw Linesque, colour Blanco.",
  },
  {
    id: "glen-waverley-investment-property-motorised-blockout-roller-blinds",
    name: "Investment Property Motorised Blinds, Glen Waverley",
    location: "Glen Waverley",
    type: "Residential",
    products: ["Motorised blockout roller blinds"],
    story: "For an investment property in Glen Waverley, Tiptop Blinds installed motorised blockout roller blinds in Shaw Vibe Ice in two bedrooms, one bathroom, two kitchen windows and across the sliding door leading to the balcony. The property owner chose motorisation to eliminate chains and associated child safety concerns.",
  },
  {
    id: "somerton-two-storey-velvet-curtain-qanstruct",
    name: "Two-Storey Velvet Curtain, Somerton",
    location: "Somerton",
    type: "Commercial",
    products: ["Wavefold velvet curtain"],
    story: "Working with Qanstruct on an industrial and logistics facility in Somerton, Tiptop Blinds installed a two-storey wavefold velvet curtain behind the staircase. Made in InStyle Atelier Velvet, colour Dreamy, it measures 4.5m wide with a 6m drop and hangs on a specialised heavy-duty track to carry the weight of the velvet.",
  },
  {
    id: "highett-motorised-wavefold-sheer-curtains-thomas-archer",
    name: "Motorised Wavefold Sheers, Highett",
    location: "Highett",
    type: "Residential",
    products: ["Motorised wavefold sheer curtains", "Blockout roller blinds"],
    story: "In a new Thomas Archer home in Highett, Tiptop Blinds installed double-height motorised wavefold sheer curtains in Zepel Allusion, colour Rattan, in the staircase void. In the bedrooms, blockout roller blinds in Shaw Palm Beach Blockout, colour Lyric, provide light control and night-time privacy.",
  },
  {
    id: "glen-iris-retractable-louvre-roof-thomas-archer",
    name: "Retractable Louvre Roof, Glen Iris",
    location: "Glen Iris · Thomas Archer Homes",
    type: "Residential",
    products: ["Fully Retractable Aluminium Louvre Roof – White"],
    story: "At a new Thomas Archer home in Glen Iris, Tiptop Blinds installed a white, fully retractable aluminium louvre roof over a north-facing outdoor entertaining area overlooking parklands. The motorised louvres tilt, turn and retract to expose two-thirds of the roof to the open sky.",
  },
  {
    id: "port-melbourne-double-curtains-velvet-voile",
    name: "Velvet & Voile Double Curtains, Port Melbourne",
    location: "Port Melbourne",
    type: "Residential",
    products: ["Double curtains", "Velvet drapes", "Black voile sheer curtains"],
    story: "In a Port Melbourne apartment, Tiptop Blinds installed double curtains throughout, with black voile sheers closest to the windows and lined velvet drapes in James Dunlop Château, colour Foxglove. The sheers give daytime privacy while keeping the city views visible, and the centre-opening drapes provide full room darkening at night.",
  },
  {
    id: "ashwood-motorised-linen-curtains-blockout-roller-blinds",
    name: "Motorised Linen Curtains, Ashwood",
    location: "Ashwood",
    type: "Residential",
    products: ["Motorised sheer curtains", "Motorised double curtains", "Cassette roller blinds"],
    story: "For a new townhouse in Ashwood, Tiptop Blinds installed Nettex Hampton 100% linen sheer curtains throughout on ceiling-mounted motorised tracks. The master bedroom has motorised double curtains on curved tracks with a blockout lining, and the children's bedrooms have manual cassette roller blinds in Shaw Linesque, colour Dove.",
  },
  {
    id: "mordialloc-chiki-chan-black-timber-plantation-shutters",
    name: "Black Plantation Shutters, Chiki Chan Mordialloc",
    location: "Mordialloc",
    type: "Hospitality",
    products: ["Black timber plantation shutters"],
    story: "Tiptop Blinds installed black timber plantation shutters throughout Chiki Chan, a contemporary Asian fusion restaurant in the heart of Mordialloc. The adjustable blades let staff control natural light and glare during the day and create a more intimate dining atmosphere at night.",
  },
  {
    id: "east-st-kilda-white-plantation-shutters-shaped-windows",
    name: "Shutters for Shaped Windows, East St Kilda",
    location: "East St Kilda",
    type: "Residential",
    products: ["White timber plantation shutters"],
    story: "For a contemporary home in East St Kilda, Tiptop Blinds installed white timber plantation shutters on the narrow sidelight window beside the front door and in the tall, angled feature window on the façade. The upper shutter in the feature window was custom-shaped to follow the angle of the roofline.",
  },
  {
    id: "prahran-cromwell-black-white-shopfront-awnings",
    name: "Striped Shopfront Awnings, Cromwell Prahran",
    location: "Prahran",
    type: "Commercial",
    products: ["Fixed shopfront awnings"],
    story: "Tiptop Blinds installed classic black and white striped shopfront awnings at Cromwell Australia, a long-established wholesale furniture, lighting and homewares showroom in Prahran catering to the interior design industry. A series of custom-made awnings side by side shades the large display windows along the building's frontage.",
  },
  {
    id: "oakleigh-mig-collection-striped-shopfront-awning",
    name: "Striped Shopfront Awning, Oakleigh",
    location: "Oakleigh",
    type: "Commercial",
    products: ["Shopfront awning"],
    story: "Tiptop Blinds installed a shopfront awning for The Mig Collection in Oakleigh in the classic Docril black-and-white striped fabric. It complements the monochromatic angel mural above while providing shade and protecting merchandise from direct sunlight.",
  },
  {
    id: "kooyong-kumo-motorised-folding-arm-awning",
    name: "KUMO Folding Arm Awning, Kooyong",
    location: "Kooyong",
    type: "Residential",
    products: ["KUMO motorised folding arm awning"],
    story: "At a home in Kooyong, Tiptop Blinds installed a motorised KUMO retractable folding arm awning in the black-and-white stripe Docril fabric by Ricky Richards. It measures 6m wide with a 3.5m projection, and its full cassette protects the fabric and operating mechanism when retracted.",
  },
  {
    id: "brighton-east-motorised-wire-guided-awnings",
    name: "Motorised Wire Guided Awnings, Brighton East",
    location: "Brighton East",
    type: "Residential",
    products: ["Motorised wire guided awnings"],
    story: "For an architectural home in Brighton East, Tiptop Blinds installed motorised wire guided mesh awnings in Outlook Monument fabric with 95% sun block and 5% openness. The awnings travel along fine stainless steel wires rather than side channels and retract into aluminium cassettes when not in use.",
  },
  {
    id: "glenroy-auto-canvas-awnings",
    name: "Auto Canvas Awnings, Glenroy",
    location: "Glenroy",
    type: "Residential",
    products: ["2 × Auto Canvas Awnings"],
    story: "Tiptop Blinds installed two manual auto canvas awnings across the front windows of a weatherboard home in Glenroy. Made in Somerton Canvas, colour Marino Paperbark, the striped awnings use spring-loaded, self-locking arms and block direct sunlight before it reaches the glass.",
  },
];
