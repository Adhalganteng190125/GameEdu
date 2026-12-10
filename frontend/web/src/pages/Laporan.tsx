import { useMemo, useState } from "react";
import { Card, Badge } from "@gameedu/ui"; // sesuaikan path import jika tidak memakai alias @gameedu/ui

interface RekapSiswa {
  id: string;
  nama: string;
  sesi: string;
  tanggal: string;
  benar: number;
  totalSoal: number;
  skor: number;
  status: "Tuntas" | "Remedial" | "Belum Main";
}

const DUMMY_REKAP: RekapSiswa[] = [
  {
    id: "1",
    nama: "sasa",
    sesi: "Kuis Aljabar Dasar #1",
    tanggal: "2026-11-28",
    benar: 9,
    totalSoal: 10,
    skor: 90,
    status: "Tuntas",
  },
  {
    id: "2",
    nama: "cinul",
    sesi: "Kuis Aljabar Dasar #1",
    tanggal: "2026-11-28",
    benar: 6,
    totalSoal: 10,
    skor: 60,
    status: "Remedial",
  },
  {
    id: "3",
    nama: "lutfi kurniawan",
    sesi: "Tantangan Trigonometri",
    tanggal: "2026-12-01",
    benar: 8,
    totalSoal: 10,
    skor: 80,
    status: "Tuntas",
  },
  {
    id: "4",
    nama: "adhal muntaha",
    sesi: "Tantangan Trigonometri",
    tanggal: "2026-12-01",
    benar: 0,
    totalSoal: 10,
    skor: 0,
    status: "Belum Main",
  },
  {
    id: "5",
    nama: "ismi umayah",
    sesi: "Kuis Aljabar Dasar #1",
    tanggal: "2026-11-28",
    benar: 6,
    totalSoal: 10,
    skor: 60,
    status: "Remedial",
  },
];

export default function Laporan() {
  const [selectedSesi, setSelectedSesi] = useState<string>("SEMUA");
  const [selectedStatus, setSelectedStatus] = useState<string>("SEMUA");
  const [searchNama, setSearchNama] = useState<string>("");

  const daftarSesi = useMemo(() => {
    return Array.from(new Set(DUMMY_REKAP.map((item) => item.sesi)));
  }, []);

  const dataTerfilter = useMemo(() => {
    return DUMMY_REKAP.filter((item) => {
      const cocokSesi = selectedSesi === "SEMUA" || item.sesi === selectedSesi;
      const cocokStatus =
        selectedStatus === "SEMUA" || item.status === selectedStatus;
      const cocokNama = item.nama
        .toLowerCase()
        .includes(searchNama.trim().toLowerCase());
      return cocokSesi && cocokStatus && cocokNama;
    });
  }, [selectedSesi, selectedStatus, searchNama]);

  const ringkasan = useMemo(() => {
    const pesertaAktif = dataTerfilter.filter((d) => d.status !== "Belum Main");
    const rataRataSkor =
      pesertaAktif.length > 0
        ? Math.round(
            pesertaAktif.reduce((acc, cur) => acc + cur.skor, 0) /
              pesertaAktif.length
          )
        : 0;
    const tuntasCount = dataTerfilter.filter(
      (d) => d.status === "Tuntas"
    ).length;
    const tingkatTuntas =
      dataTerfilter.length > 0
        ? Math.round((tuntasCount / dataTerfilter.length) * 100)
        : 0;

    return {
      totalSiswa: dataTerfilter.length,
      rataRataSkor,
      tingkatTuntas,
      perluRemedial: dataTerfilter.filter((d) => d.status === "Remedial")
        .length,
    };
  }, [dataTerfilter]);

  const handleExportCSV = () => {
    const header = ["Nama Siswa", "Sesi Game", "Tanggal", "Benar/Total", "Skor", "Status"];
    const rows = dataTerfilter.map((d) => [
      d.nama,
      d.sesi,
      d.tanggal,
      `${d.benar}/${d.totalSoal}`,
      d.skor,
      d.status,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "laporan-gameedu.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header & Aksi */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Laporan</h1>
          <p className="text-sm text-slate-500">
            Rekap hasil belajar siswa dari setiap sesi game yang sudah dimainkan.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCSV}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Export CSV
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs font-medium text-slate-500">Rata-rata Skor</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ringkasan.rataRataSkor}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-slate-500">Tingkat Tuntas</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">
            {ringkasan.tingkatTuntas}%
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-slate-500">Perlu Remedial</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            {ringkasan.perluRemedial} siswa
          </p>
        </Card>
        <Card>
          <p className="text-xs font-medium text-slate-500">Total Tercatat</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {ringkasan.totalSiswa} siswa
          </p>
        </Card>
      </div>

      {/* Filter */}
      <Card>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <input
            type="text"
            placeholder="Cari nama siswa..."
            value={searchNama}
            onChange={(e) => setSearchNama(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={selectedSesi}
            onChange={(e) => setSelectedSesi(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="SEMUA">Semua Sesi Game</option>
            {daftarSesi.map((sesi) => (
              <option key={sesi} value={sesi}>
                {sesi}
              </option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="SEMUA">Semua Status</option>
            <option value="Tuntas">Tuntas</option>
            <option value="Remedial">Remedial</option>
            <option value="Belum Main">Belum Main</option>
          </select>
        </div>
      </Card>

      {/* Tabel Rekap */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-medium">Nama Siswa</th>
                <th className="pb-3 font-medium">Sesi Game</th>
                <th className="pb-3 font-medium">Tanggal</th>
                <th className="pb-3 font-medium">Jawaban Benar</th>
                <th className="pb-3 font-medium">Skor</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dataTerfilter.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    Tidak ada data laporan yang sesuai dengan filter.
                  </td>
                </tr>
              ) : (
                dataTerfilter.map((row) => (
                  <tr key={row.id} className="text-slate-700">
                    <td className="py-3 font-medium text-slate-900">
                      {row.nama}
                    </td>
                    <td className="py-3">{row.sesi}</td>
                    <td className="py-3">{row.tanggal}</td>
                    <td className="py-3">
                      {row.benar} / {row.totalSoal}
                    </td>
                    <td className="py-3 font-semibold">{row.skor}</td>
                    <td className="py-3">
                      <Badge>{row.status}</Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
