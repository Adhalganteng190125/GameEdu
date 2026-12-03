import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface NavItem {
  to: string;
  label: string;
  icon: "home" | "soal" | "game" | "class" | "report" | "settings";
}

const navItems: NavItem[] = [
  { to: "/", label: "Beranda", icon: "home" },
  { to: "/bank-soal", label: "Bank Soal", icon: "soal" },
  { to: "/sesi-game", label: "Sesi Game", icon: "game" },
  { to: "/kelas-siswa", label: "Kelas & Siswa", icon: "class" },
  { to: "/laporan", label: "Laporan", icon: "report" },
  { to: "/pengaturan", label: "Pengaturan", icon: "settings" },
];

function Icon({ name }: { name: NavItem["icon"] }) {
  const paths: Record<NavItem["icon"], ReactNode> = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9h13v-9M9 19v-6h6v6"/></>,
    soal: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/></>,
    game: <><rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 11v4M6 13h4M16 12h.01M18 15h.01"/></>,
    class: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 19c.5-4 3-6 6-6s5.5 2 6 6M14 14c3 0 5 1.7 5.5 5"/></>,
    report: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2H12v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H5.8v-2.6H6a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L7.2 8l1.8-1.8.1.1A1.7 1.7 0 0 0 11 6a1.7 1.7 0 0 0 1-1.6v-.2h2.6v.2A1.7 1.7 0 0 0 15.6 6a1.7 1.7 0 0 0 1.9-.3l.1-.1L19.4 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V13h-.2a1.7 1.7 0 0 0-1.2 2z"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0">{paths[name]}</svg>;
}

export function Sidebar() {
  return (
    <>
      <aside className="hidden h-full w-[248px] shrink-0 flex-col border-r border-[#edf0f7] bg-white px-4 py-6 md:flex">
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#6258d9] to-[#7c67d7] text-lg font-black text-white shadow-lg shadow-indigo-200">G</div>
          <div>
            <p className="text-[17px] font-black tracking-tight text-[#27263a]">GameEdu</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#aaaac0]">Kelas interaktif</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) =>
              `flex items-center gap-3 rounded-[14px] px-3.5 py-3 text-[13px] font-bold transition-all ${isActive ? "bg-[#efedff] text-[#6258d9]" : "text-[#77778e] hover:bg-[#f7f7fb] hover:text-[#45455c]"}`}>
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex h-[68px] items-center justify-around border-t border-[#eceef5] bg-white/95 px-2 backdrop-blur md:hidden">
        {navItems.slice(0, 5).map((item) => (
          <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) =>
            `flex min-w-[58px] flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-bold ${isActive ? "text-[#6258d9]" : "text-[#9a9bad]"}`}>
            <Icon name={item.icon} />
            <span>{item.label.replace(" & Siswa", "")}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
