/**
 * The search-style question that heads each case study's story.
 * Each one only restates the product, place and setting already in that project's
 * title and summary; never add a new claim here.
 */
export const CASE_STUDY_QUESTIONS: Record<string, string> = {
  "brighton-6m-motorised-roller-blinds": "Why motorised blockout roller blinds for 6-metre windows in a Brighton home?",
  "mount-waverley-replace-vertical-blinds-with-roller-blind": "Why replace vertical blinds with a blockout roller blind in Mount Waverley?",
  "oakleigh-replace-venetian-blinds-with-roller-blind": "Why replace Venetian blinds with a blockout roller blind in an Oakleigh bedroom?",
  "marmont-bar-crown": "Why motorised roller blinds for the 4-metre windows at Marmont Bar, Southbank?",
  "balwyn-north-residence": "Why motorised roller blinds in recessed pelmets for a Balwyn North home?",
  "ravenhall-office": "Why motorised sunscreen roller blinds for a Ravenhall office?",
  "malvern-retrofit-motorised-roller-blinds": "Why retrofit motors to existing roller blinds in a Malvern study?",
  "caulfield-motorised-blockout-roller-blinds-sheer-curtains": "Why motorised blockout roller blinds and sheer curtains for a Caulfield renovation?",
  "cremorne-office-motorised-double-roller-blinds": "Why motorised double roller blinds for a Cremorne office?",
  "elsternwick-heritage-home-motorised-roller-blinds": "Why motorised blockout roller blinds for a heritage home in Elsternwick?",
  "hawthorn-roman-blinds-motorised-roller-blinds": "Why layer Roman blinds over motorised roller blinds in a Hawthorn home?",
  "caulfield-north-architectural-new-build-roller-blinds": "Why double roller blinds and motorised roller blinds for a Caulfield North new build?",
  "bay-window-blockout-roller-blinds": "Why five separate blockout roller blinds for a bay window?",
  "glen-iris-early-learning-centre-blockout-roller-blinds": "Why blockout roller blinds for a Glen Iris early learning centre?",
  "caulfield-north-black-motorised-blockout-roller-blinds": "Why black motorised blockout roller blinds for a Caulfield North home?",
  "caulfield-double-height-entry-motorised-roller-blind": "Why a motorised roller blind for a double-height entry in Caulfield?",
  "glen-waverley-investment-property-motorised-blockout-roller-blinds": "Why motorised blockout roller blinds for a Glen Waverley investment property?",
  "somerton-two-storey-velvet-curtain-qanstruct": "Why a two-storey velvet curtain behind a Somerton staircase?",
  "highett-motorised-wavefold-sheer-curtains-thomas-archer": "Why motorised wavefold sheer curtains for a Highett staircase void?",
  "glen-iris-retractable-louvre-roof-thomas-archer": "Why a retractable louvre roof for a north-facing outdoor area in Glen Iris?",
  "port-melbourne-double-curtains-velvet-voile": "Why velvet and voile double curtains for a Port Melbourne apartment?",
  "ashwood-motorised-linen-curtains-blockout-roller-blinds": "Why motorised linen curtains and blockout roller blinds for an Ashwood townhouse?",
  "mordialloc-chiki-chan-black-timber-plantation-shutters": "Why black timber plantation shutters for a Mordialloc restaurant?",
  "east-st-kilda-white-plantation-shutters-shaped-windows": "Why timber plantation shutters for shaped windows in East St Kilda?",
  "prahran-cromwell-black-white-shopfront-awnings": "Why black and white striped awnings for a Prahran showroom?",
  "oakleigh-mig-collection-striped-shopfront-awning": "Why a striped awning for an Oakleigh shopfront?",
  "kooyong-kumo-motorised-folding-arm-awning": "Why a motorised folding arm awning for a Kooyong home?",
  "brighton-east-motorised-wire-guided-awnings": "Why wire guided awnings for a Brighton East alfresco?",
  "glenroy-auto-canvas-awnings": "Why auto canvas awnings for a Glenroy weatherboard home?",
};

/** Falls back to a plain question built from the title, so a new project is never left without one. */
export const caseStudyQuestion = (project: { id: string; title: string }) =>
  CASE_STUDY_QUESTIONS[project.id] ?? `What did Tiptop Blinds install for ${project.title}?`;
