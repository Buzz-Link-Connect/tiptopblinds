// Per-category SEO titles/descriptions for /products/$category (<=60 / <=155 chars).
export const CATEGORY_SEO: Record<string, { title: string; description: string }> = {
  blinds: {
    title: "Blinds Melbourne | Roller, Roman, Venetian & More | Tiptop Blinds",
    description:
      "Custom blinds for Melbourne homes: roller, roman, venetian, vertical and honeycomb. Made in Clayton at factory-direct prices. Free measure & quote.",
  },
  curtains: {
    title: "Curtains Melbourne | Sheer, Blockout & S-Fold | Tiptop Blinds",
    description:
      "Custom curtains for Melbourne homes: sheer, blockout, S-fold and pinch pleat. Made in Clayton at factory-direct prices. Free measure & quote.",
  },
};

export interface CategoryEditorialContent {
  introduction: string[];
  faq: { question: string; answer: string }[];
}

export const CATEGORY_EDITORIAL: Record<string, CategoryEditorialContent> = {
  blinds: {
    introduction: [
      "Made-to-measure blinds give you control over privacy, glare and room darkening without taking over the room. Roller blinds suit simple, modern spaces and can use sunscreen, light-filtering or blockout fabrics. Venetian blinds let you tilt the slats as the light changes. Roman blinds add a softer fabric finish, while honeycomb blinds are useful where insulation matters.",
      "Vertical blinds and panel glides work well across wide windows and sliding doors. They move to the side for access and can cover a broad opening without a heavy look. Motorised operation can make large, high or frequently used blinds easier to manage. During a free measure and quote, we check the window, the direction of the light and how you use the room before suggesting a product.",
      "Every blind is made to the measurements of your opening. Making the order in our Clayton factory gives our team control over fit and finish, and it keeps the advice, manufacture and installation connected. You can visit the Clayton showroom to compare working displays, fabrics and colours before deciding.",
    ],
    faq: [
      { question: "Which blinds are best for bedrooms?", answer: "Blockout roller blinds are a practical starting point where room darkening and privacy matter. The best choice still depends on the window, gaps around the frame and whether you want to layer the blind with curtains." },
      { question: "Can made-to-measure blinds be motorised?", answer: "Yes. Motorisation is available for suitable blind types and is useful for large, high or frequently used windows. We can explain the control options during your free measure and quote." },
      { question: "Why have blinds measured at home?", answer: "An in-home measure lets us check the opening, mounting space, handles, light gaps and how the room is used. That helps the finished blind fit and work as intended." },
    ],
  },
  curtains: {
    introduction: [
      "Made-to-measure curtains can soften a room, manage privacy and add another layer over the glass. Sheer curtains filter daylight and give daytime privacy, while blockout curtains suit bedrooms, media rooms and spaces where stronger light control matters. Using both layers gives you more flexibility from morning to night.",
      "S-fold curtains create an even wave and suit broad windows and modern interiors. Pinch-pleat curtains have a more tailored heading that can sit comfortably in both period and contemporary rooms. Eyelet curtains offer a simple, relaxed look, while motorised tracks make wide, tall or frequently used curtains easier to open and close.",
      "Curtains need more than a fabric choice. The track position, finished drop, fullness, lining and the way the curtain stacks all affect the result. Our team measures these details at your home, then makes the order in the Clayton factory. You can also visit the showroom to compare fabrics and see how different headings move before choosing.",
    ],
    faq: [
      { question: "Should I choose sheer or blockout curtains?", answer: "Sheers are useful for soft daylight and daytime privacy. Blockout curtains give stronger privacy and room darkening. Many Melbourne homes use both so the room can change through the day." },
      { question: "Can curtains cover a wide opening?", answer: "Yes. The track, fabric weight, stack position and operation need to be planned for the opening. Motorised tracks may help where curtains are especially wide, tall or used often." },
      { question: "Why are made-to-measure curtains different?", answer: "They are planned for the actual window and room. The drop, track, fullness and returns can be adjusted for a cleaner fit and more useful light and privacy control." },
    ],
  },
};
