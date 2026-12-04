import Link from "next/link";
import Reveal from "./Reveal";
import { GlobeIcon, MailIcon, PinIcon } from "./icons";

const details = [
  {
    icon: MailIcon,
    label: "Email",
    value: "hello@ambitiousalliance.com",
    href: "mailto:hello@ambitiousalliance.com",
  },
  {
    icon: GlobeIcon,
    label: "Website",
    value: "www.ambitiousalliance.com",
    href: undefined,
  },
  {
    icon: PinIcon,
    label: "Address",
    value: "18, Favoured Lane, Clobek Crown Estate, Lugbe, FCT, Abuja.",
    href: undefined,
  },
];

export default function ContactBand() {
  return (
    <section className="bg-[linear-gradient(to_bottom,theme(colors.tint.page)_50%,#000000_50%)] px-6">
      <Reveal className="mx-auto grid max-w-[1200px] overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.12)] lg:grid-cols-2">
        <div className="p-10 md:p-16">
          <p className="text-[13px] font-medium text-brand-600">Get in touch</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            Let&apos;s build something{" "}
            <span className="font-serif italic">meaningful.</span>
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-[1.75] text-ink/65">
            Have an idea, a business challenge or a project in mind? We would
            love to hear from you.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            Start a Project
          </Link>
        </div>

        <div className="bg-ink p-10 text-white md:p-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            Contact details
          </p>
          <ul className="mt-8 space-y-7">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="text-sm text-white/50">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-[16px] transition-colors hover:text-gold"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-[16px]">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}