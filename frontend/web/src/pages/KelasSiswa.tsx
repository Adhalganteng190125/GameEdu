import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { Kelas, Siswa } from "@gameedu/types";
import { Card } from "@gameedu/ui";
import {
  addKelas,
  addSiswa,
  deleteKelas,
  deleteSiswa,
  getAllKelas,
  getSiswaByKelas,
} from "../lib/kelasStorage";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Terjadi kesalahan saat menyimpan data.";
}

function StudentInitials({ name }: { name: string }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#efedff] text-xs font-black text-[#6258d9]">
      {initials}
    </span>
  );
}

export default function KelasSiswa() {
  const [kelas, setKelas] = useState<Kelas[]>([]);
  const [siswa, setSiswa] = useState<Siswa[]>([]);
  const [selectedKelasId, setSelectedKelasId] = useState("");
  const [search, setSearch] = useState("");
  const [showClassForm, setShowClassForm] = useState(false);
  const [className, setClassName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentNis, setStudentNis] = useState("");
  const [error, setError] = useState("");

  function reload(preferredKelasId = selectedKelasId) {
    try {
      const nextKelas = getAllKelas();
      const nextSelectedId = nextKelas.some((item) => item.id === preferredKelasId)
        ? preferredKelasId
        : nextKelas[0]?.id ?? "";

      setKelas(nextKelas);
      setSelectedKelasId(nextSelectedId);
      setSiswa(nextSelectedId ? getSiswaByKelas(nextSelectedId) : []);
      setError("");
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    }
  }

  useEffect(() => {
    reload("");
  }, []);

  const selectedKelas = kelas.find((item) => item.id === selectedKelasId);
  const filteredKelas = useMemo(
    () => kelas.filter((item) => item.nama.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())),
    [kelas, search],
  );
  const totalSiswa = kelas.reduce((total, item) => total + item.jumlahSiswa, 0);

  function handleSelectKelas(kelasId: string) {
    setSelectedKelasId(kelasId);
    try {
      setSiswa(getSiswaByKelas(kelasId));
      setError("");
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    }
  }

  function handleAddKelas(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const newKelas = addKelas(className);
      setClassName("");
      setShowClassForm(false);
      reload(newKelas.id);
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    }
  }

  function handleAddSiswa(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedKelas) return;

    try {
      addSiswa(selectedKelas.id, studentName, studentNis);
      setStudentName("");
      setStudentNis("");
      reload(selectedKelas.id);
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    }
  }

  function handleDeleteKelas(item: Kelas) {
    const confirmation = item.jumlahSiswa > 0
      ? `Hapus kelas "${item.nama}" beserta ${item.jumlahSiswa} siswanya?`
      : `Hapus kelas "${item.nama}"?`;
    if (!window.confirm(confirmation)) return;

    try {
      deleteKelas(item.id);
      reload("");
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  function handleDeleteSiswa(item: Siswa) {
    if (!window.confirm(`Hapus ${item.nama} dari kelas ini?`)) return;

    try {
      deleteSiswa(item.id);
      reload(selectedKelasId);
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#6258d9]">
            Manajemen kelas
          </p>
          <h1 className="text-[26px] font-bold tracking-[-0.02em] text-[#303149] md:text-[30px]">
            Kelas &amp; Siswa
          </h1>
          <p className="mt-1 text-sm text-[#858799]">
            Atur kelas yang kamu ampu dan daftar siswa di dalamnya.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError("");
            setShowClassForm(true);
          }}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#6258d9] px-4 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(98,88,217,.18)] transition hover:bg-[#574dc9]"
        >
          <span className="text-lg leading-none">+</span>
          Tambah kelas
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="flex items-center gap-4 rounded-[18px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
          <span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#efedff] text-[#6258d9]">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path d="M3 19V7l9-4 9 4v12M3 8l9 4 9-4M12 12v9M7.5 10 16 6" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold text-[#858799]">Total kelas</p>
            <p className="mt-1 text-2xl font-black text-[#303149]">{kelas.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 rounded-[18px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
          <span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-emerald-50 text-emerald-600">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2" />
              <path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M15 15c3.5 0 5 1.8 5.5 5" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-bold text-[#858799]">Total siswa terdaftar</p>
            <p className="mt-1 text-2xl font-black text-[#303149]">{totalSiswa}</p>
          </div>
        </Card>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.5fr)]">
        <Card className="rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-[#303149]">Daftar kelas</h2>
              <p className="mt-0.5 text-xs text-[#a0a1af]">{kelas.length} kelas dibuat</p>
            </div>
            <label className="sr-only" htmlFor="cari-kelas">Cari kelas</label>
            <input
              id="cari-kelas"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari kelas..."
              className="h-9 w-36 rounded-lg border border-[#e8eaf2] bg-[#fafaff] px-3 text-xs outline-none transition focus:border-[#8176df] sm:w-40"
            />
          </div>

          {kelas.length === 0 ? (
            <div className="rounded-[15px] border border-dashed border-[#e3e5ef] bg-[#fafaff] px-5 py-9 text-center">
              <p className="text-sm font-bold text-[#55566c]">Belum ada kelas</p>
              <p className="mt-1 text-xs leading-5 text-[#a0a1af]">
                Tambahkan kelas untuk mulai mendaftarkan siswa.
              </p>
            </div>
          ) : filteredKelas.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#a0a1af]">Kelas tidak ditemukan.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {filteredKelas.map((item) => {
                const active = selectedKelasId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2 rounded-[14px] border p-3 transition ${
                      active ? "border-[#d9d4ff] bg-[#f7f6ff]" : "border-transparent hover:bg-[#fafaff]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectKelas(item.id)}
                      aria-pressed={active}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] text-xs font-black ${
                        active ? "bg-[#6258d9] text-white" : "bg-[#f0f1f7] text-[#858799]"
                      }`}>
                        {item.nama.slice(0, 2).toUpperCase()}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-[#45455c]">{item.nama}</span>
                        <span className="mt-0.5 block text-xs text-[#a0a1af]">{item.jumlahSiswa} siswa</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteKelas(item)}
                      aria-label={`Hapus kelas ${item.nama}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#aaaabd] transition hover:bg-rose-50 hover:text-rose-600"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                        <path d="M4 7h16M10 11v6M14 11v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                      </svg>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card className="min-h-[320px] rounded-[20px] border-0 p-5 shadow-[0_8px_30px_rgba(69,75,120,.055)] md:p-6">
          {!selectedKelas ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#efedff] text-2xl font-light text-[#6258d9]">+</span>
              <h2 className="mt-4 text-base font-bold text-[#45455c]">Pilih atau buat kelas</h2>
              <p className="mt-1 max-w-xs text-sm leading-6 text-[#a0a1af]">
                Daftar siswa akan ditampilkan di sini setelah kamu memilih kelas.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9799aa]">Detail kelas</p>
                  <h2 className="mt-1 text-xl font-black text-[#303149]">{selectedKelas.nama}</h2>
                  <p className="mt-1 text-xs text-[#a0a1af]">{siswa.length} siswa terdaftar</p>
                </div>
              </div>

              <form onSubmit={handleAddSiswa} className="mb-5 grid gap-2 rounded-[15px] bg-[#f8f8fc] p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)_auto]">
                <label className="sr-only" htmlFor="nama-siswa">Nama siswa</label>
                <input
                  id="nama-siswa"
                  type="text"
                  value={studentName}
                  onChange={(event) => setStudentName(event.target.value)}
                  placeholder="Nama siswa"
                  required
                  className="h-10 min-w-0 rounded-lg border border-[#e8eaf2] bg-white px-3 text-sm outline-none focus:border-[#8176df]"
                />
                <label className="sr-only" htmlFor="nis-siswa">NIS (opsional)</label>
                <input
                  id="nis-siswa"
                  type="text"
                  value={studentNis}
                  onChange={(event) => setStudentNis(event.target.value)}
                  placeholder="NIS (opsional)"
                  className="h-10 min-w-0 rounded-lg border border-[#e8eaf2] bg-white px-3 text-sm outline-none focus:border-[#8176df]"
                />
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-[#6258d9] px-4 text-xs font-bold text-white transition hover:bg-[#574dc9]"
                >
                  + Tambah siswa
                </button>
              </form>

              {siswa.length === 0 ? (
                <div className="rounded-[15px] border border-dashed border-[#e3e5ef] px-5 py-10 text-center">
                  <p className="text-sm font-bold text-[#55566c]">Belum ada siswa di kelas ini</p>
                  <p className="mt-1 text-xs text-[#a0a1af]">Tambahkan siswa menggunakan formulir di atas.</p>
                </div>
              ) : (
                <div className="divide-y divide-[#f0f1f5]">
                  {siswa.map((item, index) => (
                    <div key={item.id} className="flex items-center gap-3 py-3 first:pt-1">
                      <StudentInitials name={item.nama} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#45455c]">{item.nama}</p>
                        <p className="mt-0.5 text-xs text-[#a0a1af]">
                          {item.nis ? `NIS ${item.nis}` : `Siswa ${index + 1}`}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteSiswa(item)}
                        aria-label={`Hapus siswa ${item.nama}`}
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-[#aaaabd] transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </Card>
      </div>

      {showClassForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#24233b]/40 px-4 py-6 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-tambah-kelas"
            className="w-full max-w-md rounded-[22px] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#6258d9]">Kelas baru</p>
                <h2 id="modal-tambah-kelas" className="mt-1 text-xl font-black text-[#303149]">Tambah kelas</h2>
                <p className="mt-1 text-sm text-[#858799]">Masukkan nama kelas yang kamu ampu.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowClassForm(false)}
                aria-label="Tutup formulir"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-lg text-[#a0a1af] hover:bg-[#f4f4f8]"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleAddKelas} className="space-y-4">
              {error && (
                <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                  {error}
                </p>
              )}
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-[#45455c]">Nama kelas</span>
                <input
                  autoFocus
                  type="text"
                  value={className}
                  onChange={(event) => setClassName(event.target.value)}
                  placeholder="Contoh: XI IPA 2"
                  required
                  className="h-11 w-full rounded-xl border border-[#e8eaf2] px-3 text-sm outline-none focus:border-[#8176df] focus:ring-4 focus:ring-[#8176df]/10"
                />
              </label>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowClassForm(false)}
                  className="h-10 rounded-lg px-4 text-sm font-bold text-[#858799] hover:bg-[#f5f5f9]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-lg bg-[#6258d9] px-4 text-sm font-bold text-white hover:bg-[#574dc9]"
                >
                  Simpan kelas
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
