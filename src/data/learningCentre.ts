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

// Client-supplied write-ups, verbatim (only obvious typos fixed).
export const clientProjects: ClientProject[] = [
  {
    id: "marmont-bar-crown",
    name: "Marmont Bar, Crown Casino",
    location: "Southbank",
    type: "Hospitality",
    products: ["Motorised roller blinds", "Light-filtering fabric", "Drops over 4 m"],
    story: "Located along the Crown Riverwalk in Melbourne’s prestigious Crown precinct, Marmont is a vibrant Californian-inspired restaurant and bar boasting spectacular views of the Yarra River and Melbourne’s city skyline. Designed to transition effortlessly from relaxed daytime dining to a sophisticated nightlife destination, the venue required a window furnishing solution that complemented its striking interiors. Tiptop Blinds manufactured and installed extra-high motorised roller blinds in a light-filtering fabric, softening the natural light while maintaining the open, airy feel of the space. With impressive drops exceeding 4 metres, specialised commercial-grade tubes and motors were used to ensure smooth, reliable operation. The result is spectacular — a seamless combination of functionality, understated elegance and large-scale commercial craftsmanship.",
  },
  {
    id: "balwyn-north-residence",
    name: "Balwyn North Residence",
    location: "Balwyn North · Story Built & Karavasil Architects",
    type: "Residential",
    products: ["Motorised roller blinds", "Recessed pelmets", "Light-filtering fabric"],
    story: "Complementing the home's refined architectural detailing and expansive glazing, Tiptop Blinds installed motorised light-filtering roller blinds throughout the residence. Carefully integrated into purpose-designed recessed pelmets, the blinds disappear completely when retracted, preserving the clean, minimalist aesthetic and uninterrupted views of the surrounding landscape. Motorisation ensures effortless operation, particularly for the higher, hard-to-reach windows. When lowered, the light-filtering fabric softens natural light, provides excellent daytime protection from sun and glare, and offers a degree of nighttime privacy. The result is a discreet yet highly functional window furnishing solution that respects the architectural intent of this beautifully considered home.",
  },
  {
    id: "ravenhall-office",
    name: "Commercial Office, Ravenhall",
    location: "Ravenhall",
    type: "Commercial",
    products: ["Motorised sunscreen blinds", "Black sunscreen mesh", "Hardwired motors"],
    story: "For this contemporary office space in Ravenhall, Tiptop Blinds installed motorised sunscreen roller blinds, providing instant protection from sun, heat and glare, as well as daytime privacy, at the touch of a button. Black sunscreen mesh was selected for its sleek commercial aesthetic and superior outward visibility, with the darker mesh allowing views of the blue sky and surrounding greenery to remain particularly clear. The project involved a challenging installation above a staircase, where windows were difficult to access. Our experienced installation team specialises in complex installations, with hardwired motorisation available for blinds in locations where recharging battery-operated motors is impractical. Our licensed electrician takes care of the electrical requirements, and we work closely with clients and builders during the planning stages to coordinate pre-wiring requirements, ensuring a seamless installation and effortless operation for years to come.",
  },
];
