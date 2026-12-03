import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Badge, Card, CardHeader, CardTitle } from "@gameedu/ui";
import type { Soal } from "@gameedu/types";
import { getAllSoal } from "../lib/soalStorage";

function StatCard({
  title,
  value,
  caption,
  accent,
}: {
  title: string;
  value: string;
  caption: string;
  accent: "orange" | "green" | "blue";
}) {
  const accentClass = {
    orange: "bg-amber-50 text-amber-600",
    green: "bg-emerald-50 text-emerald-600",
    blue: "bg-blue-50 text-blue-600",
  }[accent];

  return (
    <Card className="flex min-h-[112px] items-center gap-4 rounded-[18px] border-0 p-4 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-5">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] ${accentClass}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-current" />
      </div>
      <div className="min-w-0">
        <p className="text-[12px] font-bold text-[#77778e]">{title}</p>
        <p className="mt-0.5 text-[10px] text-[#b0b1bf]">{caption}</p>
        <p className="mt-1.5 text-[20px] font-black leading-none text-[#303149]">{value}</p>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [soal, setSoal] = useState<Soal[]>([]);

  useEffect(() => {
    setSoal(getAllSoal());
  }, []);

  const totalSoal = soal.length;
  const sudahDireview = useMemo(() => soal.filter((s) => s.sudahDireview).length, [soal]);
  const soalHots = useMemo(
    () => soal.filter((s) => ["C4", "C5", "C6"].includes(s.tingkat)).length,
    [soal]
  );
  const soalTerbaru = soal.slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      <Card className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[24px] border-0 bg-gradient-to-br from-[#6258d9] via-[#7768dc] to-[#9a83df] p-6 text-white shadow-[0_18px_45px_rgba(98,88,217,.18)] md:min-h-[245px] md:flex-row md:items-center md:p-10">
        <div className="relative z-10 max-w-[540px]">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-white/70">Dashboard Guru</p>
          <h1 className="text-[26px] font-black leading-tight md:text-[38px]">Ubah setiap bab menjadi arena kelas</h1>
          <p className="mt-3 max-w-md text-[13px] leading-6 text-white/75">
            Kelola bank soal, buat sesi game, dan pantau progres siswa — semua dari satu dashboard.
          </p>
          <Link
            to="/sesi-game"
            className="mt-5 inline-flex h-11 items-center rounded-xl bg-white px-5 text-[12px] font-black text-[#6258d9] shadow-lg shadow-indigo-900/10 transition-transform hover:-translate-y-0.5"
          >
            Buat sesi game →
          </Link>
        </div>
        <div className="absolute -right-12 -top-14 h-64 w-64 rounded-full border-[28px] border-white/[0.07]" />
        <div className="relative hidden h-[150px] w-[150px] shrink-0 rotate-3 grid-cols-2 gap-3 md:grid">
          {["A", "B", "C", "D"].map((huruf, index) => (
            <div key={huruf} className={`flex items-center justify-center rounded-[22px] text-xl font-black text-[#6258d9] shadow-xl ${index === 1 ? "translate-y-3 bg-[#ffc85c]" : index === 2 ? "-translate-y-3 bg-[#65d3ae]" : "bg-white"}`}>
              {huruf}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total soal"
          caption="Semua bab"
          value={`${totalSoal} soal`}
          accent="orange"
        />
        <StatCard
          title="Sudah direview"
          caption="Siap dipakai di game"
          value={`${sudahDireview} dari ${totalSoal}`}
          accent="green"
        />
        <StatCard title="Soal HOTS" caption="Level C4–C6" value={`${soalHots} soal`} accent="blue" />
      </div>

      <Card className="rounded-[20px] border-0 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
        <CardHeader>
          <CardTitle>Soal terbaru</CardTitle>
          <Link to="/bank-soal" className="text-sm font-semibold text-brand-600 hover:underline">
            + Tambah soal
          </Link>
        </CardHeader>

        {soalTerbaru.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-400">
            Belum ada soal. Mulai tambahkan soal pertamamu di menu Bank soal.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {soalTerbaru.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex items-center gap-3">
                  <Badge color="orange">{s.tingkat}</Badge>
                  <div>
                    <p className="text-sm font-medium text-slate-700 line-clamp-1">
                      {s.pertanyaan}
                    </p>
                    <p className="text-xs text-slate-400">
                      {s.jenis === "pilihan_ganda" ? "Pilihan ganda" : "Isian singkat"}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-slate-400">{s.durasiDetik} dtk</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
