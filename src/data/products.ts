import type { Project } from "./projects";

export const products: Project[] = [
  {
    slug: "needit",
    name: "Needit",
    shortName: "Needit",
    type: "Buyer-led marketplace",
    url: "needit.ng",
    summary:
      "Needit is a buyer-led marketplace that changes the way people find products and services. Rather than searching through multiple listings, buyers post what they need and sellers respond with offers. Buyers can compare offers, select a seller and continue the conversation. Needit is designed to make buying more convenient and give sellers access to genuine demand.",
    tone: "orange",
    image: "/work/needit.jpg",
    fullImage: "/work/needit-full.jpg",
  },
  {
    slug: "biteflow",
    name: "Biteflow",
    shortName: "Biteflow",
    type: "In development",
    summary:
      "Biteflow is a digital ordering product being developed for food businesses. It is designed to help restaurants present their menus online, receive customer orders and simplify the ordering experience through familiar communication channels.",
    tone: "gold",
  },
];