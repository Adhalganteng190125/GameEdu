import { useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import SoalList from "./pages/SoalList";
import SoalForm from "./pages/SoalForm";
import SesiGame from "./pages/SesiGame";
import KelasSiswa from "./pages/KelasSiswa";
import Laporan from "./pages/Laporan";
import Pengaturan from "./pages/Pengaturan";
import Login from "./pages/Login";
import { API_BASE_URL } from "./lib/auth";

type SessionStatus = "loading" | "authenticated" | "unauthenticated" | "unavailable";

function ProtectedLayout() {
  const location = useLocation();
  const [status, setStatus] = useState<SessionStatus>("loading");

  useEffect(() => {
    let active = true;

    fetch(`${API_BASE_URL}/api/auth/me`, { credentials: "include" })
      .then((response) => {
        if (active) {
          setStatus(response.ok ? "authenticated" : response.status === 401 ? "unauthenticated" : "unavailable");
        }
      })
      .catch(() => {
        if (active) setStatus("unavailable");
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return <main className="flex min-h-screen items-center justify-center text-sm font-semibold text-[#77758e]">Memeriksa sesi login...</main>;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (status === "unavailable") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-lg font-bold text-[#292744]">Server login tidak dapat dihubungi.</p>
        <p className="text-sm text-[#77758e]">Pastikan backend berjalan dengan perintah <code>npm run dev</code>.</p>
      </main>
    );
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bank-soal" element={<SoalList />} />
        <Route path="/bank-soal/tambah" element={<SoalForm />} />
        <Route path="/sesi-game" element={<SesiGame />} />
        <Route path="/kelas-siswa" element={<KelasSiswa />} />
        <Route path="/laporan" element={<Laporan />} />
        <Route path="/pengaturan" element={<Pengaturan />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
