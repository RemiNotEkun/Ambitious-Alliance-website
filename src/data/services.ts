export type Service = {
  slug: string;
  title: string;
  description: string;
  includes: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "product-design",
    title: "Product Design",
    description:
      "We design digital products around the people who use them and the businesses they serve. From early ideas to detailed interfaces, we help clients define product requirements, simplify complex journeys and create experiences that are intuitive and purposeful.",
    includes: [
      "UI/UX design",
      "Product discovery",
      "User flows",
      "Wireframes",
      "Interactive prototypes",
      "Design systems",
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    description:
      "We build websites and web platforms that communicate clearly, perform reliably and support business objectives. Whether it is a corporate website, an online storefront or a custom platform, we focus on creating an experience that is easy to navigate and manage.",
    includes: [
      "Corporate websites",
      "E-commerce websites",
      "Web platforms",
      "Website redesigns",
      "Maintenance",
    ],
  },
  {
    slug: "branding",
    title: "Branding",
    description:
      "We help businesses build distinctive, memorable and credible brand identities that reflect who they are and what they stand for. Our branding services combine strategy, creativity and design to ensure consistency across every customer touchpoint. Whether launching a new brand or repositioning an existing one, we create identities that communicate value, inspire trust and support long-term business growth.",
    includes: [
      "Brand strategy and positioning",
      "Logo design and visual identity",
      "Brand messaging and storytelling",
      "Brand guidelines and identity systems",
      "Corporate and marketing materials",
      "Digital and social media branding",
      "Brand development and rebranding",
    ],
  },
  {
    slug: "app-development",
    title: "App Development",
    description:
      "We turn product ideas and business requirements into functional applications. We work with clients to understand the problem, establish the right features and develop software that can evolve with their needs.",
    includes: [
      "Mobile applications",
      "Web applications",
      "Custom business software",
      "MVP development",
      "Application integrations",
    ],
  },
  {
    slug: "aerial-photography",
    title: "Aerial Photography",
    description:
      "We capture places, properties and projects from perspectives that conventional photography cannot easily achieve. Our aerial photography and videography services help clients document their work, present their assets and tell more compelling visual stories.",
    includes: [
      "Real estate",
      "Site documentation",
      "Corporate media",
      "Event coverage",
    ],
    note: "Subject to project requirements and applicable flight permissions.",
  },
  {
    slug: "technical-consultancy",
    title: "Technical Consultancy",
    description:
      "We help businesses make informed technology decisions and navigate technical challenges. Combining our core experience with specialist expertise, we support clients in evaluating solutions, defining requirements and identifying practical approaches to implementation.",
    includes: [
      "Digital transformation",
      "Product and software strategy",
      "Systems integration",
      "Technical infrastructure advisory",
      "Spatial intelligence",
    ],
  },
];