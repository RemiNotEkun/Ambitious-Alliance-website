import type { Person } from "@/data/team";

const tiles = ["bg-tint-orange", "bg-tint-gold", "bg-tint-black"];

function initials(name: string) {
  const parts = name.replace(".", "").split(" ");
  return parts[0][0] + parts[parts.length - 1][0];
}

export default function Avatar({
  person,
  index = 0,
  className = "",
}: {
  person: Person;
  index?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${tiles[index % tiles.length]} ${className}`}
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
    </div>
  );
}