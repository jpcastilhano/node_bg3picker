import { CharacterCard } from "@/components/CharacterCard/CharacterCard";
import type { PartyMember } from "@/types/character";

interface GeneratorCardProps { characters: PartyMember[]; }

export function GeneratorCard({ characters }: GeneratorCardProps) {
  if (characters.length === 0) {
    return (
      <section className="grid min-h-44 place-items-center border border-dashed border-[#28477f] bg-[#0a101c]/70 px-6 text-center">
        <div>
          <p className="font-display text-xl font-black uppercase text-[#b6c9f4]">Pick your drop</p>
          <p className="mt-2 text-xs text-[#5f739a]">Choose random builds or campaign companions above.</p>
        </div>
      </section>
    );
  }

  return (
    <section aria-live="polite" aria-label="Generated party" className={`grid gap-4 md:grid-cols-2 ${characters.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
      {characters.map((character, index) => <CharacterCard key={character.id} character={character} index={index} />)}
    </section>
  );
}
