const en = {
  meta: {
    title: "Adore | Premium incense and perfume",
    description: "Premium incense and perfume inspired by Ethiopia's rich aromatic heritage.",
  },
  a11y: {
    skip: "Skip to content",
    home: "Adore, home",
    mainNav: "Main",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    siteNavigation: "Site navigation",
    language: "Change language",
  },
  nav: { collection: "Collection", story: "Our Story", contact: "Contact" },
  placeholder: {
    image: "Placeholder image",
    description: "Placeholder description",
    section: "Placeholder section",
    confirm: "To be confirmed",
  },
  categories: { incense: "Incense", perfume: "Perfume" },
  hero: {
    title: "Scent, slowly released",
    text: "Premium incense and perfume, inspired by Ethiopia’s aromatic heritage.",
    explore: "Explore Collection",
    contact: "Contact Us",
    alt: "A clay incense burner heaped with resin, beside an amber glass bottle on dark wood",
  },
  home: {
    statement:
      "Adore brings fragrance into everyday life: the warmth of natural resin, delicate floral notes, and woods that stay with you long after the smoke has cleared.",
    etan: "Etan, the Amharic word for incense, and where our story begins.",
    featured: "Four scents to begin with",
    materialsTitle: "Resin, wood and flower",
    materialsText:
      "In Ethiopia, incense belongs to daily life. It is lit beside the coffee ceremony and carried through churches. That heritage is what Adore is inspired by.",
    readStory: "Read Our Story",
    tradeTitle: "For shops, hotels and spaces that care about scent",
    ingredientsAlt:
      "Frankincense resin, aromatic wood and rose petals laid out on a sand-colored surface",
  },
  trade: {
    boutique: {
      title: "Boutiques",
      text: "Stock Adore incense and perfume in your shop.",
    },
    hospitality: {
      title: "Hotels and spas",
      text: "Talk to us about a scent for your rooms, lobby or treatment spaces.",
    },
    wholesale: { title: "Wholesale", text: "Ask about larger orders and supply." },
  },
  collection: {
    title: "The collection",
    intro:
      "Incense for the room, perfume for the skin. These four scents are proposed concepts, so names, notes and sizes may change.",
    description: "Explore Adore incense and perfume: frankincense, amber, rose and oud.",
    filter: "Filter by type",
    all: "All",
    countOne: "{count} scent",
    countOther: "{count} scents",
  },
  scent: {
    size: "Size",
    ask: "Ask about this scent",
    whatsappMessage: "Hello Adore, I would like to know more about {name}.",
    unfolds: "How it unfolds",
    top: { label: "Top note", when: "The first impression" },
    heart: { label: "Heart note", when: "Once it settles" },
    base: { label: "Base note", when: "What stays" },
    proposed: "Proposed notes, to be confirmed.",
    howTo: "How to use it",
    next: "Next scent",
  },
  story: {
    description:
      "The inspiration behind Adore: Ethiopian incense, natural resins, florals and woods.",
    title: "It starts with resin, warmth and a little patience",
    intro:
      "Adore brings the beauty of fragrance into everyday life through carefully selected incense and perfume.",
    heritageTitle: "Etan, lit and shared",
    heritage: [
      "Etan is the Amharic word for incense. In Ethiopia its smoke is part of the coffee ceremony, rising beside the pot as the beans are roasted, poured and shared.",
      "It also has a long place in the Ethiopian Orthodox Church, where incense is burned during services. Frankincense trees grow in the dry lowlands of the country’s north and west, and their resin has been traded for centuries.",
      "This is the heritage Adore draws on, for incense and for perfume alike.",
    ],
    materialsTitle: "Three families of material",
    materials: [
      {
        name: "Resin",
        text: "Frankincense is the dried sap of the Boswellia tree. Warmed, it turns from bright and citrus-like to deep and balsamic.",
      },
      {
        name: "Flower",
        text: "Rose and jasmine bring lightness. They sit in the middle of a fragrance and soften what surrounds them.",
      },
      {
        name: "Wood",
        text: "Oud, sandalwood and cedar are the slowest notes. They give a scent its depth and its length.",
      },
    ],
    madeTitle: "How it is sourced and made",
    madeText:
      "We are still confirming these details, and will publish them here once we can stand behind every word.",
    made: [
      { label: "Makers", text: "Who blends and finishes each product" },
      { label: "Place", text: "Where the incense and perfume are produced" },
      { label: "Sourcing", text: "Where each ingredient comes from" },
      { label: "Process", text: "How each scent is made, step by step" },
    ],
    philosophyTitle: "Few notes, given room",
    philosophy: [
      "We believe a fragrance should be easy to live with. Each scent is built around three clear notes, so you can follow it from the first impression to what stays behind.",
      "Nothing needs to be loud. A good scent changes a room quietly.",
    ],
  },
  contact: {
    title: "Talk to us",
    description: "Reach Adore by WhatsApp, email or Instagram, or send an inquiry.",
    intro: "Ask about a scent, a gift, or bringing Adore into your shop or hotel.",
    email: "Email",
    formTitle: "Write a message",
    tradeTitle: "Boutiques, hotels and wholesale",
  },
  form: {
    name: "Your name",
    company: "Company (optional)",
    topic: "What is it about?",
    scent: "Scent (optional)",
    noScent: "No particular scent",
    message: "Message",
    whatsapp: "Continue in WhatsApp",
    email: "Continue by email",
    note: "Your message opens in the app you choose, ready to send. This site does not store it.",
    topics: {
      general: "General question",
      scent: "A scent in the collection",
      gift: "Gifts",
      boutique: "Boutique or retail",
      hospitality: "Hotel, spa or hospitality",
      wholesale: "Wholesale",
    },
    lines: { topic: "Inquiry", scent: "Scent", name: "Name", company: "Company" },
  },
  footer: {
    note: "Products, descriptions and images on this site are placeholders until confirmed by Adore.",
  },
  notFound: {
    title: "This page has drifted off",
    text: "The address may have changed, or never existed.",
  },
};

/** Every language must provide exactly this shape. */
export type Messages = typeof en;

export default en;
