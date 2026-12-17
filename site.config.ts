import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Kico Durham Cookies",
  shortName: "Kico Cookies",
  tagline: "Homemade loaded premium cookies from a local home bakery in Pickering and Ajax.",
  category: "Cookie bakery",
  schemaType: "Bakery",
  area: "Pickering and Ajax, ON",
  siteUrl: "https://kico-durham-cookies-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "bakery-pastel",
    colors: { accent: "#786462" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Loaded cookies in Pickering and Ajax",
    headline: "Homemade loaded premium cookies",
    subhead: "Kico Durham Cookies is a local home bakery in Pickering and Ajax making homemade loaded premium cookies, including Premium Chocolate Chunk, Oreo, Biscoff and S’mores. Halal, sold in boxes. DM to order, with delivery and pickup available.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/kico.durham.cookies" },
    images: [
      { src: "/images/post-1.jpg", alt: "A hand holding a white Kico cookie box filled with loaded cookies", width: 3072, height: 4096 },
      { src: "/images/post-5.jpg", alt: "A close up of a loaded cookie topped with a Biscoff cookie and white chocolate", width: 720, height: 1280 },
      { src: "/images/post-2.jpg", alt: "Four square cookies with chocolate pieces on top", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the cookies", href: "#gallery" },
  },

  highlights: [
    "Loaded premium cookies",
    "Premium Chocolate Chunk, Oreo, Biscoff and S’mores",
    "Halal",
    "Sold in boxes",
    "Delivery and pickup in Pickering and Ajax",
  ],

  about: {
    title: "A local home bakery in Durham",
    body: [
      "Kico Durham Cookies is a local home bakery in Pickering and Ajax making homemade loaded premium cookies. Flavours include Premium Chocolate Chunk, Oreo, Biscoff and S’mores.",
      "Cookies are halal and sold in boxes. DM us to order, with delivery and pickup available.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A close up of a loaded cookie topped with a Biscoff cookie and white chocolate", width: 720, height: 1280 },
  },

  menu: {
    label: "Cookies",
    title: "Cookie flavours",
    variant: "list",
    showPrices: false,
    priceNote: "DM us to order and ask about box prices.",
    groups: [
      {
        title: "Loaded cookies",
        items: [
          { name: "Premium Chocolate Chunk", description: "A homemade loaded cookie." },
          { name: "Oreo", description: "A loaded cookie with Oreo." },
          { name: "Biscoff", description: "A loaded cookie with Biscoff." },
          { name: "S’mores", description: "A loaded cookie with s’mores flavours." },
        ],
      },
    ],
    footnote: "Cookies are halal and sold in boxes.",
  },

  gallery: {
    title: "Cookie boxes and close ups",
    items: [
      { src: "/images/post-1.jpg", width: 3072, height: 4096, alt: "A hand holding a white Kico cookie box filled with loaded cookies", caption: "Cookie box", href: "https://www.instagram.com/p/DgK_3RFREgJ/" },
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "Four square cookies with chocolate pieces on top", caption: "Chocolate topped cookies", href: "https://www.instagram.com/p/DgGeYwOAYOm/" },
      { src: "/images/post-4.jpg", width: 640, height: 1136, alt: "Four loaded cookies on a baking tray", caption: "Fresh from the oven", href: "https://www.instagram.com/p/DfujcMfg7o-/" },
      { src: "/images/post-5.jpg", width: 720, height: 1280, alt: "A close up of a loaded cookie topped with a Biscoff cookie and white chocolate", caption: "Biscoff cookie", href: "https://www.instagram.com/p/DfsFWc5Ah9t/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "kico.durham.cookies",
    embeds: ["https://www.instagram.com/p/DgK_3RFREgJ/", "https://www.instagram.com/p/DgGeYwOAYOm/", "https://www.instagram.com/p/DfsFWc5Ah9t/"],
  },

  order: {
    label: "Order",
    title: "Order a box of cookies",
    intro: "DM us to order a box of loaded cookies. Delivery and pickup are available in Pickering and Ajax.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Kico Durham Cookies! I would like to order.\nFlavours:\nNumber of boxes:\nDelivery or pickup:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/kico.durham.cookies" },
    ],
    note: "Pickering and Ajax. Delivery and pickup available.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM us to order on Instagram." },
    { q: "Do you deliver?", a: "Yes. Delivery and pickup are available in Pickering and Ajax." },
    { q: "Are your cookies halal?", a: "Yes, our cookies are halal." },
    { q: "What flavours do you have?", a: "Premium Chocolate Chunk, Oreo, Biscoff and S’mores." },
  ],

  contact: {
    title: "Contact",
    area: "Pickering and Ajax, Durham Region, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/kico.durham.cookies/" },
    ],
  },

  seo: {
    title: "Kico Durham Cookies | Loaded cookies in Pickering and Ajax",
    description: "Homemade loaded premium cookies from a local halal home bakery in Pickering and Ajax. Chocolate Chunk, Oreo, Biscoff and S’mores. DM to order.",
    keywords: ["Kico Durham Cookies", "cookies Pickering", "cookies Ajax", "loaded cookies Durham", "halal cookies Pickering"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
