import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../lib/auth";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
          remember: formData.get("remember") === "on",
        }),
      });

      if (!response.ok) {
        const result = await response.json() as { message?: string };
        setNotice(result.message ?? "Login gagal. Periksa kembali data akunmu.");
        return;
      }

      const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
      navigate(from && from !== "/login" ? from : "/dashboard", { replace: true });
    } catch {
      setNotice("Tidak dapat menghubungi server. Pastikan backend sudah dijalankan.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-full bg-white lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#f5f3ff] px-12 py-10 lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -left-32 top-28 h-80 w-80 rounded-full bg-[#dcd7ff]/70 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-[#e1e9ff]/80 blur-3xl" />

        <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#6258d9] to-[#8874e2] text-xl font-black text-white shadow-lg shadow-indigo-200">
            G
          </span>
          <span>
            <span className="block text-lg font-black tracking-tight text-[#27263a]">GameEdu</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9492ae]">Kelas interaktif</span>
          </span>
        </Link>

        <div className="relative z-10 mx-auto w-full max-w-[500px] py-12">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-xs font-bold text-[#6258d9] shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#7cceaa]" />
            Belajar jadi lebih seru
          </div>
          <h1 className="max-w-[480px] text-5xl font-black leading-[1.12] tracking-[-0.04em] text-[#292744] xl:text-[56px]">
            Buat kelas jadi{" "}
            <span className="bg-gradient-to-r from-[#6258d9] to-[#a270d4] bg-clip-text text-transparent">
              lebih hidup.
            </span>
          </h1>
          <p className="mt-6 max-w-[420px] text-base leading-7 text-[#77758f]">
            Kelola soal, mulai sesi game, dan lihat perkembangan belajar siswa dalam satu tempat.
          </p>

          <div className="relative mt-12 rounded-[28px] border border-white/90 bg-white/75 p-6 shadow-[0_24px_70px_-38px_rgba(74,65,150,0.35)] backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#9b99af]">Aktivitas kelas</p>
                <p className="mt-1 text-lg font-extrabold text-[#35334d]">Semangat belajar hari ini!</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#efedff] text-[#6258d9]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                  <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
                  <path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z" />
                </svg>
              </div>
            </div>
            <div className="mt-6 flex items-end gap-2" aria-hidden="true">
              {[34, 52, 42, 68, 56, 83, 64, 96, 73, 88, 62, 100].map((height, index) => (
                <div
                  key={index}
                  className={`flex-1 rounded-t-md ${index === 7 ? "bg-[#7568df]" : "bg-[#e2dfff]"}`}
                  style={{ height: `${height}px` }}
                />
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[10px] font-semibold text-[#aaa8bc]">
              <span>08.00</span><span>10.00</span><span>12.00</span><span>14.00</span><span>16.00</span>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs font-medium text-[#a19fb4]">
          © GameEdu · Belajar bersama, tumbuh bersama.
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="mb-12 inline-flex items-center gap-2 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#6258d9] to-[#8874e2] text-lg font-black text-white">G</span>
            <span className="text-lg font-black tracking-tight text-[#27263a]">GameEdu</span>
          </Link>

          <div className="mb-9">
            <p className="text-sm font-bold text-[#7568df]">Selamat datang kembali 👋</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#292744]">Masuk ke akunmu</h2>
            <p className="mt-2 text-sm leading-6 text-[#89879d]">Masukkan detail akun untuk melanjutkan ke dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="mb-2 block text-sm font-bold text-[#45435e]">Email atau nama pengguna</label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="nurulhuda"
                required
                className="h-12 w-full rounded-xl border border-[#e8e7f0] bg-white px-4 text-sm text-[#35334d] outline-none transition placeholder:text-[#b5b3c2] focus:border-[#8176df] focus:ring-4 focus:ring-[#8176df]/10"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-bold text-[#45435e]">Kata sandi</label>
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  required
                  className="h-12 w-full rounded-xl border border-[#e8e7f0] bg-white px-4 pr-12 text-sm text-[#35334d] outline-none transition placeholder:text-[#b5b3c2] focus:border-[#8176df] focus:ring-4 focus:ring-[#8176df]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[#aaa8bc] transition hover:text-[#6258d9]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                    {showPassword ? (
                      <><path d="M3 3l18 18" /><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a15.7 15.7 0 0 1-3.1 3.8M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8" /></>
                    ) : (
                      <><path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" /><circle cx="12" cy="12" r="3" /></>
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#77758f]">
              <input id="remember" type="checkbox" name="remember" className="h-4 w-4 rounded border-[#d9d7e5] accent-[#7165d9] focus:ring-[#8176df]" />
              Ingat saya
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#6258d9] to-[#7666dc] text-sm font-extrabold text-white shadow-lg shadow-[#7165d9]/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#7165d9]/25 focus:outline-none focus:ring-4 focus:ring-[#8176df]/25"
            >
              {isSubmitting ? "Memeriksa..." : "Masuk"}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2 h-4 w-4">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            {notice && <p role="status" className="rounded-xl bg-[#f5f3ff] px-4 py-3 text-sm leading-5 text-[#6258d9]">{notice}</p>}
          </form>

          <p className="mt-8 text-center text-xs leading-5 text-[#aaa8bc]">
            Butuh bantuan masuk? Hubungi administrator sekolahmu.
          </p>
        </div>
      </section>
    </main>
  );
}
