export function Header() {
  return (
    <header className="flex items-center justify-between border-b-2 border-[#2864e8] py-5">
      <div className="flex items-center gap-3">
        <span className="font-display grid size-10 -rotate-3 place-items-center bg-[#2864e8] text-sm font-black text-white">D20</span>
        <div><p className="font-display text-sm font-black uppercase tracking-tight">BG3 // Party Forge</p><p className="text-[9px] uppercase tracking-[.26em] text-[#7795d8]">Random squad builder</p></div>
      </div>
      <span className="hidden border border-[#28477f] px-3 py-1 text-[9px] font-bold uppercase tracking-[.2em] text-[#9bb5ed] sm:block">No bad rolls</span>
    </header>
  );
}
