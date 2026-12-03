export function Topbar() {
  return (
    <header className="flex h-[66px] shrink-0 items-center justify-between border-b border-[#edf0f7] bg-white px-4 md:h-[76px] md:px-7">
      <div className="md:hidden">
        <p className="text-base font-black text-[#27263a]">GameEdu</p>
      </div>
      <div className="hidden md:block">
        <p className="text-[12px] font-medium text-[#aaaabd]">Selamat datang kembali,</p>
        <p className="mt-0.5 text-[14px] font-bold text-[#34344a]">Budi Santoso · Matematika</p>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <span className="hidden rounded-full bg-[#f3f1ff] px-3.5 py-2 text-[11px] font-bold text-[#6258d9] lg:inline-block">
          XI IPA 2
        </span>
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eceef5] bg-[#fafaff] text-[#77778e]" aria-label="Notifikasi">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6258d9] to-[#8a79dc] text-xs font-black text-white">
          BS
        </div>
      </div>
    </header>
  );
}
