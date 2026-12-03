import { useEffect, useMemo, useState } from "react";
import { Button, Card } from "@gameedu/ui";
import type { SesiGame as SesiGameType, Soal } from "@gameedu/types";
import { getAllSoal } from "../lib/soalStorage";

type GameMode = {
  name: string;
  description: string;
  color: string;
  icon: "speed" | "grid";
};

const modes: GameMode[] = [
  {
    name: "Speed Clash",
    description: "Jawab cepat dan dapatkan poin untuk tim.",
    color: "#6258d9",
    icon: "speed",
  },
  {
    name: "Territory Grid",
    description: "Kuasai petak arena dengan jawaban benar.",
    color: "#ef8e73",
    icon: "grid",
  },
];

function GameIcon({ type }: { type: GameMode["icon"] }) {
  if (type === "speed") {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
        <path d="M26 5 12 26h11l-2 17 15-23H25l1-15Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-9 w-9" aria-hidden="true">
      {[
        [7, 7], [19, 7], [31, 7],
        [7, 19], [19, 19], [31, 19],
        [7, 31], [19, 31], [31, 31],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="9" height="9" rx="2" fill="currentColor" opacity={x === 19 && y === 19 ? 1 : 0.65} />
      ))}
    </svg>
  );
}

function makeRoomCode() {
  return `MAT-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function SesiGame() {
  const [soal, setSoal] = useState<Soal[]>([]);
  const [selectedMode, setSelectedMode] = useState("Speed Clash");
  const [selectedBab, setSelectedBab] = useState("");
  const [selectedKelas, setSelectedKelas] = useState("XI IPA 2");
  const [questionCount, setQuestionCount] = useState(10);
  const [roomCode, setRoomCode] = useState(makeRoomCode);
  const [sessions, setSessions] = useState<SesiGameType[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const allSoal = getAllSoal();
    setSoal(allSoal);
    if (allSoal.length) setSelectedBab(allSoal[0].bab);
  }, []);

  const babOptions = useMemo(
    () => Array.from(new Set(soal.map((item) => item.bab))),
    [soal]
  );

  const soalForBab = useMemo(
    () => soal.filter((item) => item.bab === selectedBab),
    [soal, selectedBab]
  );

  function createSession() {
    const selectedSoal = soalForBab.slice(0, questionCount);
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

  function copyRoomCode() {
    void navigator.clipboard?.writeText(roomCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="mb-1 text-[11px] font-black uppercase tracking-[0.16em] text-[#6258d9]">Pengelolaan kelas</p>
          <h1 className="text-[22px] font-black text-[#303149] md:text-[28px]">Sesi Game</h1>
          <p className="mt-1 text-[12px] text-[#999aaa]">Siapkan arena belajar untuk siswa kelasmu.</p>
        </div>
        <button
          type="button"
          onClick={() => setRoomCode(makeRoomCode())}
          className="hidden rounded-xl border border-[#e5e7f0] bg-white px-4 py-2.5 text-[12px] font-bold text-[#77778e] shadow-sm hover:border-[#6258d9] hover:text-[#6258d9] sm:block"
        >
          Acak kode baru
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex flex-col gap-5">
          <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#aaaabd]">Langkah 1</p>
                <h2 className="mt-1 text-[15px] font-black text-[#303149]">Pilih mode permainan</h2>
              </div>
              <span className="rounded-full bg-[#efedff] px-3 py-1.5 text-[10px] font-black text-[#6258d9]">
                2 mode
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {modes.map((mode) => {
                const active = selectedMode === mode.name;
                return (
                  <button
                    type="button"
                    key={mode.name}
                    onClick={() => setSelectedMode(mode.name)}
                    className={`group relative flex min-h-[112px] items-center gap-4 overflow-hidden rounded-[16px] border p-4 text-left transition-all ${
                      active
                        ? "border-transparent bg-[#6258d9] text-white shadow-[0_12px_28px_rgba(98,88,217,.22)]"
                        : "border-[#eceef5] bg-white text-[#303149] hover:border-[#cbc8ee]"
                    }`}
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[15px] ${
                        active ? "bg-white/15 text-white" : "bg-[#f4f3ff] text-[#6258d9]"
                      }`}
                      style={!active ? { color: mode.color } : undefined}
                    >
                      <GameIcon type={mode.icon} />
                    </div>
                    <div>
                      <p className="text-[14px] font-black">{mode.name}</p>
                      <p className={`mt-1 max-w-[180px] text-[10px] leading-4 ${active ? "text-white/70" : "text-[#a0a1b0]"}`}>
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
            <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#aaaabd]">Langkah 2</p>
            <h2 className="mt-1 text-[15px] font-black text-[#303149]">Atur sesi</h2>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <label className="flex flex-col gap-2">
                <span className="text-[11px] font-bold text-[#77778e]">Kelas</span>
                <select
                  value={selectedKelas}
                  onChange={(event) => setSelectedKelas(event.target.value)}
                  className="h-11 rounded-xl border border-[#e8eaf2] bg-[#fafaff] px-3 text-[12px] font-bold text-[#55566c] outline-none focus:border-[#6258d9]"
                >
                  <option>XI IPA 2</option>
                  <option>XI IPA 1</option>
                  <option>X IPS 1</option>
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-[11px] font-bold text-[#77778e]">Bab materi</span>
                <select
                  value={selectedBab}
                  onChange={(event) => setSelectedBab(event.target.value)}
                  className="h-11 rounded-xl border border-[#e8eaf2] bg-[#fafaff] px-3 text-[12px] font-bold text-[#55566c] outline-none focus:border-[#6258d9]"
                >
                  {babOptions.map((bab) => <option key={bab}>{bab}</option>)}
                  {babOptions.length === 0 && <option>Belum ada soal</option>}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-[11px] font-bold text-[#77778e]">Jumlah soal</span>
                <div className="flex h-11 items-center rounded-xl border border-[#e8eaf2] bg-[#fafaff] px-2">
                  <button type="button" onClick={() => setQuestionCount((value) => Math.max(5, value - 5))} className="h-7 w-8 text-[#6258d9]">−</button>
                  <strong className="flex-1 text-center text-[12px] text-[#55566c]">{questionCount} soal</strong>
                  <button type="button" onClick={() => setQuestionCount((value) => Math.min(20, value + 5))} className="h-7 w-8 text-[#6258d9]">+</button>
                </div>
              </label>
            </div>

            <div className="mt-4 rounded-[14px] bg-[#f8f8fc] px-4 py-3">
              <p className="text-[11px] text-[#999aaa]">
                <span className="font-black text-[#6258d9]">{soalForBab.length}</span> soal tersedia untuk bab ini
              </p>
            </div>
          </Card>
        </div>

        <Card className="h-fit rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#aaaabd]">Kode ruangan</p>
          <button
            type="button"
            onClick={copyRoomCode}
            className="mt-3 flex h-[82px] w-full items-center justify-center rounded-[16px] bg-[#f1efff] text-[28px] font-black tracking-[0.08em] text-[#6258d9]"
            title="Salin kode ruangan"
          >
            {roomCode}
          </button>
          <p className="mt-2 text-center text-[10px] font-bold text-[#aaaabd]">
            {copied ? "Kode berhasil disalin" : "Klik untuk menyalin kode"}
          </p>

          <div className="my-5 h-px bg-[#eff0f5]" />

          <div className="space-y-3">
            <div className="flex justify-between text-[11px]"><span className="text-[#aaaabd]">Mode</span><strong className="text-[#55566c]">{selectedMode}</strong></div>
            <div className="flex justify-between text-[11px]"><span className="text-[#aaaabd]">Kelas</span><strong className="text-[#55566c]">{selectedKelas}</strong></div>
            <div className="flex justify-between text-[11px]"><span className="text-[#aaaabd]">Soal</span><strong className="text-[#55566c]">{Math.min(questionCount, soalForBab.length || questionCount)} soal</strong></div>
          </div>

          <Button
            type="button"
            onClick={createSession}
            className="mt-5 h-12 w-full rounded-[13px] border-0 bg-[#6258d9] text-[12px] shadow-[0_10px_24px_rgba(98,88,217,.22)] hover:bg-[#574dc9]"
          >
            Buat sesi game
          </Button>
        </Card>
      </div>

      {sessions.length > 0 && (
        <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-black text-[#303149]">Sesi baru saja dibuat</h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-black text-emerald-600">Siap dimainkan</span>
          </div>
          {sessions.slice(0, 3).map((session) => (
            <div key={session.id} className="flex items-center justify-between border-t border-[#f0f1f5] py-3">
              <div>
                <p className="text-[12px] font-black text-[#55566c]">{session.namaPermainan}</p>
                <p className="mt-0.5 text-[10px] text-[#aaaabd]">{session.bab} · {session.kelasId}</p>
              </div>
              <strong className="rounded-lg bg-[#f1efff] px-3 py-2 text-[11px] text-[#6258d9]">{session.kodeRoom}</strong>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
