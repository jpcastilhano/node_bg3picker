"use client";
import { useState } from "react";
import type { PartyMember, PartySize } from "@/types/character";
import { generateCompanions, generateFullParty } from "@/utils/generator";
import { GeneratorCard } from "./GeneratorCard";
import { GeneratorControls } from "./GeneratorControls";

export function Generator() {
  const [partySize, setPartySize] = useState<PartySize>(4);
  const [characters, setCharacters] = useState<PartyMember[]>([]);
  function handleGenerate(size: PartySize) { setPartySize(size); setCharacters(size === 4 ? generateFullParty() : generateCompanions()); }
  return <div className="flex flex-1 flex-col justify-center py-12 sm:py-16">
    <section className="mb-10 sm:mb-12">
      <div className="ticker mb-7 w-fit bg-[#102b5c] px-4 py-2 text-[10px] font-black uppercase tracking-[.22em] text-[#c9d9ff]">Roll together · fail together</div>
      <h1 className="font-display max-w-4xl text-4xl font-black uppercase leading-[.88] tracking-[-.065em] text-white sm:text-6xl lg:text-7xl">Build your<br/><span className="text-[#4c7fed]">chaos crew.</span></h1>
      <p className="mt-6 max-w-xl text-sm leading-6 text-[#8796b4]">Random class builds or three campaign companions. No spreadsheets. No overthinking. Just roll.</p>
    </section>
    <GeneratorControls activeSize={partySize} onGenerate={handleGenerate} />
    <div className="my-9 flex items-center gap-3"><p className="text-[9px] font-black uppercase tracking-[.25em] text-[#5674b2]">Current drop</p><div className="h-px flex-1 bg-[#1d3158]" /></div>
    <GeneratorCard characters={characters} />
  </div>;
}
