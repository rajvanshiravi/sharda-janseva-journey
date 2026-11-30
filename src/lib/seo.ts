export const SITE_URL = "https://shardaraj.in";

export const SITE_NAME = "Sharda Raj";
export const SITE_NAME_HI = "शारदा राज";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-share.png`;
export const FAVICON_URL = `${SITE_URL}/favicon.png`;

export const DEFAULT_KEYWORDS = [
  "Sharda Raj",
  "शारदा राज",
  "The Pasi",
  "द पासी",
  "The Pasi An Anthropological Journey of an Indigenous Community in India",
  "Ravi Rajvanshi",
  "Pasi community history",
  "Antah Salila",
  "अंतःसलिला",
  "Samajik Nyay Se PDA Tak",
  "सामाजिक न्याय से PDA तक",
  "Uttar Pradesh SC/ST Commission",
  "Samajwadi Party",
  "Samajwadi Party Mahila Sabha",
  "Powayan Shahjahanpur",
  "Lakhimpur Kheri",
  "Social Justice India",
  "Public Leadership Uttar Pradesh",
  "shardaraj",
  "sharda",
  "powayan",
  "134",
  "134 powayan",
  "134 पुवायाँ",
  "shahjahanpur",
  "vidhansabha",
  "134 vidhansabha",
  "powayan vidhansabha",
  "mla",
  "shardaraj mla",
  "sharda raj mla",
];

export const PERSON_JSON_LD = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Sharda Raj",
  alternateName: ["शारदा राज"],
  url: SITE_URL,
  image: FAVICON_URL,
  jobTitle: "Author, Social Worker & Public Leader",
  description:
    "Social worker, writer and public figure; author of 'The Pasi: An Anthropological Journey of an Indigenous Community in India' and 'Antah Salila: Samajik Nyay Se PDA Tak'; former Member of the Uttar Pradesh SC/ST Commission.",
  birthDate: "1972-01-07",
  birthPlace: {
    "@type": "Place",
    name: "Powayan, Shahjahanpur, Uttar Pradesh, India",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rohilkhand University, Bareilly",
  },
  memberOf: [
    {
      "@type": "Organization",
      name: "Samajwadi Party",
    },
    {
      "@type": "Organization",
      name: "Samajwadi Party Mahila Sabha",
    },
    {
      "@type": "GovernmentOrganization",
      name: "Uttar Pradesh SC/ST Commission",
    },
    {
      "@type": "GovernmentOrganization",
      name: "District Planning Committee, Lakhimpur Kheri",
    },
  ],
  email: "mailto:contact@shardaraj.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Village Baniyani, P.O. Jewan, Powayan",
    addressLocality: "Shahjahanpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "242401",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/shardarajpasi",
    "https://www.instagram.com/shardarajofficial",
    "https://medium.com/@shardaraj",
    "https://www.quora.com/profile/Sharda-Raj-2",
  ],
};

export const BOOK_JSON_LD = {
  "@type": "Book",
  "@id": `${SITE_URL}/#antah-salila`,
  name: "Antah Salila: Samajik Nyay Se PDA Tak",
  alternateName: "अंतःसलिला: सामाजिक न्याय से PDA तक",
  author: { "@id": `${SITE_URL}/#person` },
  datePublished: "2026",
  inLanguage: "hi",
  genre: "Political Science & Social Justice",
  description:
    "An analytical work examining caste, constitutional equality, democratic representation, PDA participation and the future of social justice toward India 2047.",
};

export const THE_PASI_BOOK_JSON_LD = {
  "@type": "Book",
  "@id": `${SITE_URL}/#the-pasi`,
  name: "The Pasi: An Anthropological Journey of an Indigenous Community in India",
  alternateName: "द पासी",
  author: { "@id": `${SITE_URL}/#person` },
  translator: {
    "@type": "Person",
    name: "Ravi Rajvanshi",
  },
  image: `${SITE_URL}/assets/aistudio/The_Pasi__An_Indian_Portrait_f9c24d45.png`,
  datePublished: "2026",
  inLanguage: "en",
  genre: "Anthropology & Social History",
  description:
    "An anthropological and historical exploration preserving community history, examining identity and social transformation, and advancing historical representation, dignity, and social equality in India.",
};

export const ROOT_SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sharda Raj | Official Website",
      alternateName: "शारदा राज — आधिकारिक वेबसाइट",
      description:
        "Official website of Sharda Raj — author of 'The Pasi' and 'Antah Salila: Samajik Nyay Se PDA Tak', dedicated to public service, social justice and community history.",
      inLanguage: ["en-IN", "hi-IN"],
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    PERSON_JSON_LD,
    THE_PASI_BOOK_JSON_LD,
    BOOK_JSON_LD,
  ],
};

type PageSeoInput = {
  title: string;
  description: string;
  ogDescription?: string;
  path: string;
  ogType?: "website" | "article" | "profile";
  keywords?: string[];
  image?: string | null;
  imageAlt?: string;
  publishedTime?: string | null;
  modifiedTime?: string | null;
  jsonLd?: Record<string, unknown>;
};

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function buildPageHead({
  title,
  description,
  ogDescription,
  path,
  ogType = "website",
  keywords = DEFAULT_KEYWORDS,
  image = DEFAULT_OG_IMAGE,
  imageAlt = "Sharda Raj — Author & Public Leadership",
  publishedTime,
  modifiedTime,
  jsonLd,
}: PageSeoInput) {
  const url = canonicalUrl(path);
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedImage =
    image && (image.startsWith("https://") || image.startsWith("http://"))
      ? image
      : image
        ? `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
        : null;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords.join(", ") },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_IN" },
      { property: "og:locale:alternate", content: "hi_IN" },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: resolvedOgDescription },
      ...(resolvedImage
        ? [
            { property: "og:image", content: resolvedImage },
            { property: "og:image:alt", content: imageAlt },
          ]
        : []),
      ...(ogType === "article" && publishedTime
        ? [{ property: "article:published_time", content: publishedTime }]
        : []),
      ...(ogType === "article" && modifiedTime
        ? [{ property: "article:modified_time", content: modifiedTime }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: resolvedOgDescription },
      ...(resolvedImage ? [{ name: "twitter:image", content: resolvedImage }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
    ...(jsonLd
      ? {
          scripts: [
            {
              type: "application/ld+json",
              children: JSON.stringify(jsonLd),
            },
          ],
        }
      : {}),
  };
}
