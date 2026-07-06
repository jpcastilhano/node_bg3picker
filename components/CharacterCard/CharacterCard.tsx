import type { PartyMember } from "@/types/character";

interface CharacterCardProps { character: PartyMember; index: number; }

export function CharacterCard({ character, index }: CharacterCardProps) {
  const isCompanion = character.kind === "companion";
  return (
    <article className="character-card relative min-h-56 overflow-hidden p-6" style={{ animationDelay: `${index * 55}ms` }}>
      <span className="card-number absolute right-4 top-2 text-6xl font-black leading-none" aria-hidden="true">0{index + 1}</span>
      <div className="relative z-10 flex min-h-44 flex-col justify-between">
        <p className="w-fit bg-[#102b5c] px-2 py-1 text-[9px] font-black uppercase tracking-[.22em] text-[#b9ceff]">{isCompanion ? character.availability : `Build ${index + 1}`}</p>
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[.24em] text-[#5978b8]">{isCompanion ? "Companion" : "Class"}</p>
          <h2 className="font-display text-3xl font-black uppercase leading-none tracking-[-.04em] text-white">{isCompanion ? character.name : character.className}</h2>
          <div className="mt-5 border-t border-[#263b65] pt-4">
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[.2em] text-[#5978b8]">{isCompanion ? "Default class" : "Subclass"}</p>
            <p className="font-display text-sm font-bold uppercase text-[#a9c1f7]">{isCompanion ? character.className : character.subclass}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
