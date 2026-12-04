import Link from "next/link";
import Image from "next/image";

const company = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Products", href: "/products" },
  { label: "Consultants", href: "/consultants" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Product Design", href: "/services#product-design" },
  { label: "Web Development", href: "/services#web-development" },
  { label: "Branding", href: "/services#branding" },
  { label: "App Development", href: "/services#app-development" },
  { label: "Aerial Photography", href: "/services#aerial-photography" },
  { label: "Technical Consultancy", href: "/services#technical-consultancy" },
];

const linkClass = "text-sm text-white/60 transition-colors hover:text-gold";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pt-20 text-white">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
                        <Link href="/" aria-label="Ambitious Alliance home">
              <Image
                src="/logo-light.png"
                alt="Ambitious Alliance Nigeria Limited"
                width={960}
                height={247}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              A digital solutions and technology company founded in July 2024
              in Abuja, Nigeria.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-5 space-y-3">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Services</p>
            <ul className="mt-5 space-y-3">
              {services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Get in touch</p>
            <ul className="mt-5 space-y-3 text-sm text-white/60">
              <li>
                <a
                  href="mailto:hello@ambitiousalliance.com"
                  className="transition-colors hover:text-gold"
                >
                  hello@ambitiousalliance.com
                </a>
              </li>
              <li>www.ambitiousalliance.com</li>
              <li className="leading-relaxed">
                18, Favoured Lane, Clobek Crown Estate, Lugbe, FCT, Abuja.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 py-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© Ambitious Alliance Nigeria Limited. All rights reserved.</p>
          <p>RC 7700826</p>
        </div>
      </div>
    </footer>
  );
}