import type { Companion } from "@/types/character";

export const COMPANIONS: readonly Companion[] = [
  { name: "Astarion", className: "Rogue", availability: "Origin" },
  { name: "Gale", className: "Wizard", availability: "Origin" },
  { name: "Karlach", className: "Barbarian", availability: "Origin" },
  { name: "Lae'zel", className: "Fighter", availability: "Origin" },
  { name: "Shadowheart", className: "Cleric", availability: "Origin" },
  { name: "Wyll", className: "Warlock", availability: "Origin" },
  { name: "Halsin", className: "Druid", availability: "Recruitable" },
  { name: "Minthara", className: "Paladin", availability: "Recruitable" },
  { name: "Jaheira", className: "Druid", availability: "Recruitable" },
  { name: "Minsc", className: "Ranger", availability: "Recruitable" },
] as const;
