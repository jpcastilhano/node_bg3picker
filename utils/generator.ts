import { CHARACTER_CLASSES } from "@/data/classes";
import { COMPANIONS } from "@/data/companions";
import type { GeneratedCharacter, GeneratedCompanion } from "@/types/character";
import { randomItem, shuffle } from "@/utils/random";

export function generateFullParty(): GeneratedCharacter[] {
  return shuffle(CHARACTER_CLASSES)
    .slice(0, 4)
    .map((characterClass, index) => ({
      id: `${Date.now()}-${index}-${characterClass.name}`,
      kind: "build" as const,
      className: characterClass.name,
      subclass: randomItem(characterClass.subclasses),
    }));
}

export function generateCompanions(): GeneratedCompanion[] {
  return shuffle(COMPANIONS).slice(0, 3).map((companion, index) => ({
    ...companion,
    id: `${Date.now()}-${index}-${companion.name}`,
    kind: "companion" as const,
  }));
}
