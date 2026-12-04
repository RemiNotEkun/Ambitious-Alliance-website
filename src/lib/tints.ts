export const tints = {
  orange: {
    card: "bg-tint-orange hover:bg-brand",
    icon: "bg-brand text-ink group-hover:bg-white/35",
  },
  gold: {
    card: "bg-tint-gold hover:bg-gold",
    icon: "bg-gold text-ink group-hover:bg-white/35",
  },
  black: {
    card: "bg-tint-black hover:bg-ink hover:text-white",
    icon: "bg-ink text-white group-hover:bg-white/15",
  },
} as const;

export type Tone = keyof typeof tints;