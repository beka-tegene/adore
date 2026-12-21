export const site = {
  name: "Adore",
  whatsapp: { display: "+251 900 000 000", number: "251900000000" },
  email: "hello@gmail.com",
  instagram: { handle: "@hello", url: "https://www.instagram.com/hello" },
} as const;

export const navigation = [
  { href: "/collection", key: "collection" },
  { href: "/our-story", key: "story" },
  { href: "/contact", key: "contact" },
] as const;

/** Labels for these live in src/i18n/messages, under form.topics. */
export const inquiryTypes = [
  "general",
  "scent",
  "gift",
  "boutique",
  "hospitality",
  "wholesale",
] as const;

export type InquiryType = (typeof inquiryTypes)[number];

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function emailUrl(subject?: string, body?: string) {
  const query = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ]
    .filter(Boolean)
    .join("&");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}
