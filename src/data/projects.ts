export type Project = {
  slug: string;
  name: string;
  shortName: string;
  type: string;
  url?: string;
  summary: string;
  tone: "orange" | "black" | "gold" | "cream";
  /** Add a screenshot at public/work/<file> and set e.g. "/work/acres.jpg" */
  image?: string;
    /** Tall screenshot used for the hover-scroll preview */
  fullImage?: string;
};

const base: Project[] = [
  {
    slug: "acres-group",
    name: "ACRES Group",
    shortName: "ACRES Group",
    type: "Website Design & Development",
    url: "acresgroup.org",
    summary:
      "We developed a corporate website for Adonai Climate Resilience & Environmental Solutions to communicate its work in climate resilience and environmental sustainability, showcase initiatives and make information accessible to stakeholders.",
    tone: "orange",
  },
  {
    slug: "comercio-international",
    name: "Comercio International Limited",
    shortName: "Comercio",
    type: "Website Design & Development",
    url: "comerciointl.com",
    summary:
      "We created a corporate website for a company specialising in fire safety systems, with a focus on presenting its products, services and technical capabilities clearly and supporting business enquiries.",
    tone: "black",
  },
 
  {
    slug: "koop-africa",
    name: "KOOP Africa",
    shortName: "KOOP Africa",
    type: "Website Development",
    url: "koopafrica.com",
    summary:
      "We worked on the organisation’s digital presence through its corporate website.",
    tone: "cream",
  },
  {
    slug: "cmdc-global",
    name: "CMDC Global",
    shortName: "CMDC Global",
    type: "Website Development",
    url: "cmdcglobal.com",
    summary:
      "We developed a corporate website to present the organisation and its work.",
    tone: "orange",
  },
  {
    slug: "sunflower-power",
    name: "Sunflower Digital & Power Solutions",
    shortName: "Sunflower",
    type: "Website Development",
    url: "sunflowerpower.io",
    summary: "We worked on the company’s website and digital presence.",
    tone: "black",
  },
  {
    slug: "cestlap",
    name: "CESTLAP",
    shortName: "CESTLAP",
    type: "Website Development",
    url: "cestlap.com",
    summary:
      "We delivered website work to support the organisation’s online presence.",
    tone: "gold",
  },
  {
    slug: "jidadu",
    name: "Jidadu",
    shortName: "Jidadu",
    type: "Website Development",
    summary:
      "We worked on the Jidadu website as part of our client project portfolio.",
    tone: "cream",
  },
];

// Slugs that have a screenshot in public/work/<slug>.jpg
const captured = [
  "acres-group",
  "comercio-international",
  "koop-africa",
  "cmdc-global",
  "sunflower-power",
  "cestlap",
];

export const projects: Project[] = base.map((p) =>
  captured.includes(p.slug)
    ? {
        ...p,
        image: `/work/${p.slug}.jpg`,
        fullImage: `/work/${p.slug}-full.jpg`,
      }
    : p
);