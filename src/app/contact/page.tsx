import type { Metadata } from "next";
import PageHero, { Em } from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import { GlobeIcon, MailIcon, PinIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact | Ambitious Alliance",
  description:
    "Tell us what you are working on and how we can help. Get in touch with Ambitious Alliance in Abuja, Nigeria.",
};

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

export default function ContactPage() {
  return (
    <main>
      <PageHero
        crumb="Contact"
        title={
          <>
            Let&apos;s talk about your <Em>next project.</Em>
          </>
        }
        intro="Whether you are starting with an idea, improving an existing product or looking for technical expertise, we would like to hear from you. Tell us what you are working on and how we can help."
      />

      <section className="bg-tint-page px-6 pb-4 pt-4">
        <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl bg-ink p-10 text-white md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                Contact details
              </p>
              <ul className="mt-8 space-y-8">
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
                        <p className="text-[16px] leading-relaxed">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="h-full rounded-3xl bg-white p-8 md:p-12">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <Faq />
    </main>
  );
}