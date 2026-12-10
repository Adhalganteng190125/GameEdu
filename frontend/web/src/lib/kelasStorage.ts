import type { Kelas, Siswa } from "@gameedu/types";

const KELAS_KEY = "gameedu.kelas";
const SISWA_KEY = "gameedu.siswa";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isKelas(value: unknown): value is Kelas {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.nama === "string" &&
    typeof value.guruId === "string" &&
    typeof value.jumlahSiswa === "number"
  );
}

function isSiswa(value: unknown): value is Siswa {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.nama === "string" &&
    typeof value.kelasId === "string" &&
    (value.nis === undefined || typeof value.nis === "string")
  );
}

function readRecords<T>(key: string, guard: (value: unknown) => value is T): T[] {
  const raw = window.localStorage.getItem(key);
  if (!raw) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Data kelas atau siswa tidak dapat dibaca. Hapus data GameEdu dari penyimpanan browser lalu coba lagi.");
  }

  if (!Array.isArray(parsed) || !parsed.every(guard)) {
    throw new Error("Format data kelas atau siswa tidak valid.");
  }

  return parsed;
}

function writeRecords<T>(key: string, records: T[]): void {
  window.localStorage.setItem(key, JSON.stringify(records));
}

function createId(): string {
  return window.crypto.randomUUID();
}

export function getAllKelas(): Kelas[] {
  const kelas = readRecords(KELAS_KEY, isKelas);
  const siswa = readRecords(SISWA_KEY, isSiswa);

  return kelas.map((item) => ({
    ...item,
    jumlahSiswa: siswa.filter((murid) => murid.kelasId === item.id).length,
  }));
}

export function getSiswaByKelas(kelasId: string): Siswa[] {
  return readRecords(SISWA_KEY, isSiswa).filter((siswa) => siswa.kelasId === kelasId);
}

export function addKelas(nama: string): Kelas {
  const trimmedNama = nama.trim();
  if (!trimmedNama) throw new Error("Nama kelas wajib diisi.");

  const kelas = readRecords(KELAS_KEY, isKelas);
  if (kelas.some((item) => item.nama.toLocaleLowerCase() === trimmedNama.toLocaleLowerCase())) {
    throw new Error("Nama kelas tersebut sudah digunakan.");
  }

  const newKelas: Kelas = {
    id: createId(),
    nama: trimmedNama,
    guruId: "guru-local",
    jumlahSiswa: 0,
  };
  writeRecords(KELAS_KEY, [newKelas, ...kelas]);
  return newKelas;
}

export function addSiswa(kelasId: string, nama: string, nis?: string): Siswa {
  const trimmedNama = nama.trim();
  const trimmedNis = nis?.trim();
  if (!trimmedNama) throw new Error("Nama siswa wajib diisi.");

  const kelas = readRecords(KELAS_KEY, isKelas);
  if (!kelas.some((item) => item.id === kelasId)) {
    throw new Error("Kelas tidak ditemukan.");
  }

  const siswa = readRecords(SISWA_KEY, isSiswa);
  if (trimmedNis && siswa.some((item) => item.nis === trimmedNis)) {
    throw new Error("NIS tersebut sudah terdaftar.");
  }

  const newSiswa: Siswa = {
    id: createId(),
    nama: trimmedNama,
    kelasId,
    ...(trimmedNis ? { nis: trimmedNis } : {}),
  };
  writeRecords(SISWA_KEY, [newSiswa, ...siswa]);
  return newSiswa;
}

export function deleteKelas(kelasId: string): void {
  writeRecords(
    KELAS_KEY,
    readRecords(KELAS_KEY, isKelas).filter((kelas) => kelas.id !== kelasId),
  );
  writeRecords(
    SISWA_KEY,
    readRecords(SISWA_KEY, isSiswa).filter((siswa) => siswa.kelasId !== kelasId),
  );
}

export function deleteSiswa(siswaId: string): void {
  writeRecords(
    SISWA_KEY,
    readRecords(SISWA_KEY, isSiswa).filter((siswa) => siswa.id !== siswaId),
  );
}
