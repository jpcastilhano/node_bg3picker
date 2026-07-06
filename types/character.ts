export interface CharacterClass {
  name: string;
  subclasses: readonly string[];
}

export interface GeneratedCharacter {
  id: string;
  kind: "build";
  className: string;
  subclass: string;
}

export interface Companion {
  name: string;
  className: string;
  availability: "Origin" | "Recruitable";
}

export interface GeneratedCompanion extends Companion {
  id: string;
  kind: "companion";
}

export type PartyMember = GeneratedCharacter | GeneratedCompanion;
export type PartySize = 3 | 4;
