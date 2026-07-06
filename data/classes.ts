import type { CharacterClass } from "@/types/character";

export const CHARACTER_CLASSES: readonly CharacterClass[] = [
  { name: "Barbarian", subclasses: ["Berserker", "Wildheart", "Wild Magic", "Giant"] },
  { name: "Bard", subclasses: ["College of Lore", "College of Valour", "College of Swords", "College of Glamour"] },
  { name: "Cleric", subclasses: ["Life Domain", "Light Domain", "Trickery Domain", "Knowledge Domain", "Nature Domain", "Tempest Domain", "War Domain", "Death Domain"] },
  { name: "Druid", subclasses: ["Circle of the Land", "Circle of the Moon", "Circle of the Spores", "Circle of the Stars"] },
  { name: "Fighter", subclasses: ["Battle Master", "Eldritch Knight", "Champion", "Arcane Archer"] },
  { name: "Monk", subclasses: ["Way of the Open Hand", "Way of Shadow", "Way of the Four Elements", "Way of the Drunken Master"] },
  { name: "Paladin", subclasses: ["Oath of the Ancients", "Oath of Devotion", "Oath of Vengeance", "Oathbreaker", "Oath of the Crown"] },
  { name: "Ranger", subclasses: ["Hunter", "Beast Master", "Gloom Stalker", "Swarmkeeper"] },
  { name: "Rogue", subclasses: ["Thief", "Arcane Trickster", "Assassin", "Swashbuckler"] },
  { name: "Sorcerer", subclasses: ["Wild Magic", "Draconic Bloodline", "Storm Sorcery", "Shadow Magic"] },
  { name: "Warlock", subclasses: ["The Fiend", "The Great Old One", "The Archfey", "Hexblade"] },
  { name: "Wizard", subclasses: ["Abjuration", "Conjuration", "Divination", "Enchantment", "Evocation", "Illusion", "Necromancy", "Transmutation", "Bladesinging"] },
] as const;
