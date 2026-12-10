import { useEffect, useMemo, useState } from "react";
import { Card } from "@gameedu/ui";
import type { Kelas, SesiGame as SesiGameType, Soal } from "@gameedu/types";
import { getAllKelas } from "../lib/kelasStorage";
import { getAllSoal } from "../lib/soalStorage";

type GameMode = {
  name: string;
  description: string;
  icon: "speed" | "grid";
};

const modes: GameMode[] = [
  {
    name: "Speed Clash",
    description: "Jawab cepat, kumpulkan poin, dan jadilah tim terdepan.",
    icon: "speed",
  },
  {
    name: "Territory Grid",
    description: "Jawaban benar membantu tim menguasai petak arena.",
    icon: "grid",
  },
];

function GameIcon({ type }: { type: GameMode["icon"] }) {
  if (type === "speed") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <path d="M26 5 12 26h11l-2 17 15-23H25l1-15Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
      {[7, 19, 31].flatMap((x) =>
        [7, 19, 31].map((y) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="9"
            height="9"
            rx="2"
            fill="currentColor"
            opacity={x === 19 && y === 19 ? 1 : 0.65}
          />
        ))
      )}
    </svg>
  );
}

function makeRoomCode() {
  return `MAT-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function SesiGame() {
  const [soal, setSoal] = useState<Soal[]>([]);
  const [kelas, setKelas] = useState<Kelas[]>([]);
  const [selectedMode, setSelectedMode] = useState("Speed Clash");
  const [selectedBab, setSelectedBab] = useState("");
  const [selectedKelas, setSelectedKelas] = useState("");
  const [questionCount, setQuestionCount] = useState(10);
  const [roomCode, setRoomCode] = useState(makeRoomCode);
  const [sessions, setSessions] = useState<SesiGameType[]>([]);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"buat" | "riwayat">("buat");

  useEffect(() => {
    const allSoal = getAllSoal();
    setSoal(allSoal);
    if (allSoal.length) setSelectedBab(allSoal[0].bab);

    const allKelas = getAllKelas();
    setKelas(allKelas);
    if (allKelas.length) setSelectedKelas(allKelas[0].id);
  }, []);

  const babOptions = useMemo(
    () => Array.from(new Set(soal.map((item) => item.bab))),
    [soal]
  );

  const soalForBab = useMemo(
    () => soal.filter((item) => item.bab === selectedBab),
    [soal, selectedBab]
  );

  const actualQuestionCount = Math.min(
    questionCount,
    soalForBab.length || questionCount
  );

  function createSession() {
    if (!selectedKelas) return;

    const selectedSoal = soalForBab.slice(0, actualQuestionCount);
    const session: SesiGameType = {
      id: `session-${Date.now()}`,
      namaPermainan: selectedMode,
      bab: selectedBab || "Tanpa bab",
      kelasId: selectedKelas,
      mode: "arena_tim",
      soalIds: selectedSoal.map((item) => item.id),
      status: "siap",
      kodeRoom: roomCode,
      dibuatPada: new Date().toISOString(),
    };

    setSessions((current) => [session, ...current]);
  }

  async function copyRoomCode() {
    try {
      await navigator.clipboard?.writeText(roomCode);
    } catch {
      // Clipboard access is optional and may be blocked by the browser.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="flex flex-col gap-5 text-[14px] leading-relaxed">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6258d9]">
            Ruang permainan
          </p>
          <h1 className="text-[26px] font-bold tracking-[-0.02em] text-[#303149] md:text-[30px]">
            Sesi Game
          </h1>
        </div>

        <div className="hidden rounded-xl border border-[#e8eaf2] bg-white p-1 sm:flex">
          <button
            type="button"
            onClick={() => setActiveTab("buat")}
            className={`h-10 rounded-lg px-4 text-[13px] font-bold transition ${
              activeTab === "buat"
                ? "bg-[#6258d9] text-white shadow-sm"
                : "text-[#8b8d9e] hover:text-[#55566c]"
            }`}
          >
            Buat sesi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("riwayat")}
            className={`h-10 rounded-lg px-4 text-[13px] font-bold transition ${
              activeTab === "riwayat"
                ? "bg-[#6258d9] text-white shadow-sm"
                : "text-[#8b8d9e] hover:text-[#55566c]"
            }`}
          >
            Riwayat
            {sessions.length > 0 && (
              <span className="ml-1.5 rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                {sessions.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTab === "buat" ? (
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-w-0 flex-col gap-5">
            <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6258d9] text-[11px] font-black text-white">
                  1
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9799aa]">
                    Pilihan mode
                  </p>
                  <h2 className="mt-0.5 text-[17px] font-bold text-[#303149]">
                    Pilih jenis permainan
                  </h2>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {modes.map((mode) => {
                  const active = selectedMode === mode.name;
                  return (
                    <button
                      type="button"
                      key={mode.name}
                      onClick={() => setSelectedMode(mode.name)}
                      aria-pressed={active}
                      className={`relative flex min-h-[118px] items-center gap-4 overflow-hidden rounded-[16px] border p-4 text-left transition-all ${
                        active
                          ? "border-[#6258d9] bg-[#6258d9] text-white shadow-[0_12px_28px_rgba(98,88,217,.18)]"
                          : "border-[#eceef5] bg-white text-[#303149] hover:border-[#cbc8ee] hover:bg-[#fdfcff]"
                      }`}
                    >
                      <div
                        className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[16px] ${
                          active
                            ? "bg-white/15 text-white"
                            : "bg-[#f2f0ff] text-[#6258d9]"
                        }`}
                      >
                        <GameIcon type={mode.icon} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[16px] font-bold leading-tight">{mode.name}</p>
                        <p
                          className={`mt-2 max-w-[210px] text-[12px] leading-[1.55] ${
                            active ? "text-white/72" : "text-[#9a9baa]"
                          }`}
                        >
                          {mode.description}
                        </p>
                      </div>
                      {active && (
                        <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] font-black text-[#6258d9]">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6258d9] text-[11px] font-black text-white">
                  2
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9799aa]">
                    Pengaturan
                  </p>
                  <h2 className="mt-0.5 text-[17px] font-bold text-[#303149]">
                    Atur detail sesi
                  </h2>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-[#65677b]">Kelas</span>
                  <select
                    value={selectedKelas}
                    onChange={(event) => setSelectedKelas(event.target.value)}
                    className="h-12 rounded-xl border border-[#e7e9f2] bg-[#fafaff] px-3 text-[14px] font-semibold text-[#55566c] outline-none transition focus:border-[#6258d9] focus:ring-2 focus:ring-[#6258d9]/10"
                  >
                    {kelas.length === 0 ? (
                      <option value="">Buat kelas terlebih dahulu</option>
                    ) : (
                      kelas.map((item) => (
                        <option key={item.id} value={item.id}>{item.nama}</option>
                      ))
                    )}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-[#65677b]">Bab materi</span>
                  <select
                    value={selectedBab}
                    onChange={(event) => setSelectedBab(event.target.value)}
                    className="h-12 rounded-xl border border-[#e7e9f2] bg-[#fafaff] px-3 text-[14px] font-semibold text-[#55566c] outline-none transition focus:border-[#6258d9] focus:ring-2 focus:ring-[#6258d9]/10"
                  >
                    {babOptions.map((bab) => (
                      <option key={bab}>{bab}</option>
                    ))}
                    {babOptions.length === 0 && <option>Belum ada soal</option>}
                  </select>
                </label>

                <label className="flex flex-col gap-2 sm:col-span-2 xl:col-span-1">
                  <span className="text-[13px] font-semibold text-[#65677b]">
                    Jumlah soal
                  </span>
                  <div className="flex h-12 items-center rounded-xl border border-[#e7e9f2] bg-[#fafaff] px-2">
                    <button
                      type="button"
                      aria-label="Kurangi jumlah soal"
                      onClick={() =>
                        setQuestionCount((value) => Math.max(5, value - 5))
                      }
                      className="h-7 w-8 rounded-lg text-lg font-bold text-[#6258d9] hover:bg-[#efedff]"
                    >
                      −
                    </button>
                    <strong className="flex-1 text-center text-[14px] font-bold text-[#55566c]">
                      {questionCount} soal
                    </strong>
                    <button
                      type="button"
                      aria-label="Tambah jumlah soal"
                      onClick={() =>
                        setQuestionCount((value) => Math.min(20, value + 5))
                      }
                      className="h-7 w-8 rounded-lg text-lg font-bold text-[#6258d9] hover:bg-[#efedff]"
                    >
                      +
                    </button>
                  </div>
                </label>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-[12px] bg-[#f7f7fb] px-4 py-3">
                <p className="text-[12px] text-[#858799]">
                  Ketersediaan soal
                </p>
                <p className="text-[13px] font-bold text-[#6258d9]">
                  {soalForBab.length} soal tersedia
                </p>
              </div>
            </Card>
          </div>

          <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] xl:sticky xl:top-0">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9799aa]">
                  Ringkasan
                </p>
                <h2 className="mt-1 text-[17px] font-bold text-[#303149]">
                  Siap dimulai
                </h2>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-600">
                Siap
              </span>
            </div>

            <button
              type="button"
              onClick={copyRoomCode}
              className="mt-5 flex h-[78px] w-full flex-col items-center justify-center rounded-[15px] border border-[#e1defa] bg-[#f7f6ff] text-[#6258d9] transition hover:border-[#6258d9] hover:bg-[#f1efff]"
              title="Salin kode ruangan"
            >
              <strong className="text-[27px] font-bold tracking-[0.06em]">
                {roomCode}
              </strong>
              <span className="mt-1 text-[11px] font-semibold text-[#8582a5]">
                {copied ? "Kode berhasil disalin" : "Ketuk untuk menyalin"}
              </span>
            </button>

            <dl className="my-5 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-[#eff0f5] py-5">
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#9799aa]">
                  Mode
                </dt>
                <dd className="mt-1 text-[13px] font-bold text-[#55566c]">
                  {selectedMode}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#aaaabd]">
                  Kelas
                </dt>
                <dd className="mt-1 text-[13px] font-bold text-[#55566c]">
                  {kelas.find((item) => item.id === selectedKelas)?.nama ?? "Belum dipilih"}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#9799aa]">
                  Jumlah soal
                </dt>
                <dd className="mt-1 text-[13px] font-bold text-[#55566c]">
                  {actualQuestionCount} soal
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#9799aa]">
                  Status
                </dt>
                <dd className="mt-1 text-[13px] font-bold text-emerald-600">
                  Siap
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                createSession();
                setActiveTab("riwayat");
              }}
              disabled={!selectedKelas}
              className="h-12 w-full rounded-[13px] bg-[#6258d9] text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(98,88,217,.20)] transition hover:bg-[#574dc9] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buat sesi game
            </button>
            {!selectedKelas && (
              <p className="mt-3 text-center text-xs text-[#9a9baa]">
                Tambahkan kelas di menu Kelas &amp; Siswa untuk membuat sesi.
              </p>
            )}
          </Card>
        </div>
      ) : (
        <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.12em] text-[#aaaabd]">
                Sesi game
              </p>
              <h2 className="mt-1 text-[16px] font-black text-[#303149]">
                Riwayat sesi
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("buat")}
              className="h-9 rounded-xl bg-[#6258d9] px-4 text-[11px] font-black text-white"
            >
              + Sesi baru
            </button>
          </div>

          {sessions.length === 0 ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[16px] border border-dashed border-[#e3e5ef] bg-[#fafaff] text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#efedff] text-xl text-[#6258d9]">
                +
              </div>
              <p className="mt-3 text-[13px] font-black text-[#55566c]">
                Belum ada sesi dibuat
              </p>
              <p className="mt-1 max-w-[260px] text-[10px] leading-4 text-[#aaaabd]">
                Buat sesi pertama untuk memulai permainan di kelas.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#f0f1f5]">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center gap-3 py-4 first:pt-1"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#efedff] text-[12px] font-black text-[#6258d9]">
                    {session.namaPermainan === "Speed Clash" ? "SC" : "TG"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-black text-[#55566c]">
                      {session.namaPermainan}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] text-[#aaaabd]">
                      {session.bab} · {kelas.find((item) => item.id === session.kelasId)?.nama ?? "Kelas"} · {session.soalIds.length} soal
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#f1efff] px-3 py-2 text-[11px] font-black text-[#6258d9]">
                    {session.kodeRoom}
                  </span>
                  <span className="hidden rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-600 sm:inline-block">
                    Siap
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
