<img src="assets/logo-icon.png" alt="Logo GameEdu" width="160" />

#GameEdu

Platform Game Edukasi berbasis web untuk membantu guru mengelola bank soal,
menyiapkan sesi game, dan memantau aktivitas pembelajaran.

Tugas Akhir — Mata Kuliah **Pemrograman Web II**
Dosen: Uli Rizki, M.Kom — Universitas Nurul Huda

## Gambaran Aplikasi

Frontend proyek ini berfokus pada aplikasi web dashboard untuk guru:
mengelola soal, membuat sesi game, mengatur kelas dan siswa, serta meninjau laporan.

## Status Milestone

- [x] **Milestone 1** — Project, repository, dan tampilan Web untuk Guru (dashboard, bank soal)
- [ ] **Milestone 2** — Penyempurnaan alur sesi game dan integrasi backend
- [ ] **Milestone 3** — Laporan, autentikasi, deployment

## Struktur Proyek

```
GameEdu/
├── docker-compose.yml       # MySQL + phpMyAdmin untuk pengembangan lokal
├── docs/                    # Aset & panduan anggota kelompok
├── frontend/
│   └── web/                 # Dashboard Guru (React + Vite + TS)
├── backend/                 # REST API (Node + Express + TypeScript)
├── sql/                     # Migration & seed SQL (MySQL)
└── packages/
    ├── types/               # Tipe TypeScript bersama (Soal, Kelas, Siswa, SesiGame)
    └── ui/                  # Komponen UI bersama (Button, Card, Badge)
```

## Menjalankan Proyek (Development)

### 1. Prasyarat
- Node.js 20+ (lihat `.nvmrc`)
- Docker & Docker Compose (untuk database MySQL lokal)

### 2. Install dependencies
```bash
npm install
```

### 3. Jalankan database
```bash
npm run db:up
```
phpMyAdmin tersedia di `http://localhost:8081` (user: `root`, password: `root`).

### 4. Migrasi & seed database
```bash
cp backend/.env.example backend/.env
npm run db:migrate
npm run db:seed
```

### 5. Jalankan backend & frontend web
```bash
npm run dev
```
- Backend API: `http://localhost:3001`
- Web Dashboard Guru: `http://localhost:5173`

> Catatan: Pada Milestone 1, dashboard Guru bisa berjalan mandiri memakai data contoh di `localStorage`
> (lihat `frontend/web/src/lib/soalStorage.ts`) walau backend/database belum dijalankan.

## Tim Pengembang

| Nama | Nim | Peran |
|---|---|---|
| M adhal muntaha | 2455202052 |Anggota |
| Lutfhi Kurniawan | 2455202082 |Anggota |
| Citra Khusnul Arifah | 2455202017 |Anggota |
| Ismi Umayah | 2455202076 | Anggota |
| Alsya absiah| 2455202007| Anggota |

> Lengkapi tabel ini dengan data anggota kelompok kalian yang sebenarnya.

## Lisensi

Proyek tugas kuliah — bebas digunakan untuk keperluan pembelajaran.
