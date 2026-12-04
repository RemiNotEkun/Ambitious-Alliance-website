import Link from "next/link";
import Reveal from "./Reveal";
import { tints } from "@/lib/tints";



const services = [
  {
    slug: "product-design",
    title: "Product Design",
    text: "We design digital products around the people who use them and the businesses they serve.",
    tone: "orange",
    icon: (
      <>
        <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
        <path d="M14 7l3 3" />
      </>
    ),
  },
  {
    slug: "web-development",
    title: "Web Development",
    text: "We build websites and web platforms that communicate clearly, perform reliably and support business objectives.",
    tone: "gold",
    icon: (
      <>
        <path d="m8 7-5 5 5 5" />
        <path d="m16 7 5 5-5 5" />
        <path d="m14 4-4 16" />
      </>
    ),
  },
  {
    slug: "branding",
    title: "Branding",
    text: "We help businesses build distinctive, memorable and credible brand identities that reflect who they are and what they stand for.",
    tone: "black",
    icon: <path d="M12 3l9 9-9 9-9-9 9-9z" />,
  },
  {
    slug: "app-development",
    title: "App Development",
    text: "We turn product ideas and business requirements into functional applications.",
    tone: "gold",
    icon: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </>
    ),
  },
  {
    slug: "aerial-photography",
    title: "Aerial Photography",
    text: "We capture places, properties and projects from perspectives that conventional photography cannot easily achieve.",
    tone: "black",
    icon: (
      <>
        <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
      </>
    ),
  },
  {
    slug: "technical-consultancy",
    title: "Technical Consultancy",
    text: "We help businesses make informed technology decisions and navigate technical challenges.",
    tone: "orange",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </>
    ),
  },
] as const;

export default function Services() {
  return (
    <section id="services" className="bg-tint-page px-6 pb-10">
      <div className="mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 md:px-16 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-medium text-brand-600">What We Do</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            What we <span className="font-serif italic">do</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75] text-ink/65">
            Our services span product design, web development, app development,
            aerial photography and technical consultancy. Whether you need to
            establish your digital presence, develop a new product or solve a
            technical challenge, we bring the right expertise to the table.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[1000px] gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const t = tints[s.tone];
            return (
              <Reveal key={s.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={`/services#${s.slug}`}
                  className={`group flex h-full flex-col rounded-2xl p-7 text-ink transition-colors duration-300 ${t.card}`}
                >
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl  transition-colors duration-300 ${t.icon}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {s.icon}
                    </svg>
                  </span>
                  <h3 className="mt-8 text-lg font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.7] opacity-70">
                    {s.text}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}