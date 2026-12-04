import Link from "next/link";
import { team, type Person } from "@/data/team";
import Reveal from "./Reveal";

const tiles = ["bg-tint-orange", "bg-tint-gold", "bg-tint-black"];

function initials(name: string) {
  const parts = name.replace(".", "").split(" ");
  return parts[0][0] + parts[parts.length - 1][0];
}

function Card({ person, index }: { person: Person; index: number }) {
  return (
    <div className="group">
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${tiles[index % tiles.length]}`}
      >
        {person.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={person.photo}
            alt={person.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center font-serif text-6xl italic text-ink/70">
            {initials(person.name)}
          </span>
        )}
        <div className="absolute inset-0 flex items-end bg-ink/85 p-5 text-[13.5px] leading-relaxed text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {person.focus}
        </div>
      </div>
      <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-ink">
        {person.name}
      </h3>
      <p className="text-sm text-brand-600">{person.role}</p>
      <p className="mt-2 text-[13px] leading-relaxed text-ink/60 md:hidden">
        {person.focus}
      </p>
    </div>
  );
}

export default function Team() {
  const founders = team.filter((p) => p.role === "Co-Founder");
  const consultants = team.filter((p) => p.role === "Consultant");

  return (
    <section id="team" className="bg-tint-page px-6 pb-10">
      <div className="mx-auto max-w-[1200px] rounded-3xl bg-white px-6 py-16 md:px-16 md:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[13px] font-medium text-brand-600">Our Team</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
            Expertise beyond a single{" "}
            <span className="font-serif italic">discipline</span>
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75] text-ink/65">
            Our consultancy network brings together professionals with
            complementary technical backgrounds. Through project-based
            collaboration, we connect clients with specialist knowledge
            relevant to their challenges.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Meet Our Founders
          </p>
          <div className="grid max-w-[560px] gap-5 sm:grid-cols-2">
            {founders.map((p, i) => (
              <Card key={p.slug} person={p} index={i} />
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Our Consultants
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {consultants.map((p, i) => (
              <Card key={p.slug} person={p} index={i + 2} />
            ))}
          </div>
        </Reveal>

        <div className="mt-14 text-center">
          <Link
            href="/consultants"
            className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:bg-brand-600"
          >
            Meet the Consultants
          </Link>
        </div>
      </div>
    </section>
  );
}