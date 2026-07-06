import type { PartySize } from "@/types/character";
interface GeneratorControlsProps { activeSize: PartySize; onGenerate: (size: PartySize) => void; }
export function GeneratorControls({ activeSize, onGenerate }: GeneratorControlsProps) {
  return <div className="mx-auto grid w-full max-w-2xl gap-3 sm:grid-cols-2">
    <button type="button" onClick={() => onGenerate(4)} className={`px-6 py-4 text-xs font-black uppercase tracking-[.12em] transition ${activeSize === 4 ? "bg-[#2864e8] text-white shadow-[5px_5px_0_#102b5c]" : "border border-[#28477f] bg-[#0d1524] text-[#9bb5ed] hover:bg-[#12203a]"}`}>Random Builds <span className="ml-1 opacity-60">× 4</span></button>
    <button type="button" onClick={() => onGenerate(3)} className={`px-6 py-4 text-xs font-black uppercase tracking-[.12em] transition ${activeSize === 3 ? "bg-[#2864e8] text-white shadow-[5px_5px_0_#102b5c]" : "border border-[#28477f] bg-[#0d1524] text-[#9bb5ed] hover:bg-[#12203a]"}`}>Random Companions <span className="ml-1 opacity-60">× 3</span></button>
  </div>;
}
