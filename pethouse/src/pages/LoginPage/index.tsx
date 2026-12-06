import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "login";
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
        showToast("Login berhasil! Selamat datang kembali.");
      } else {
        await register(name, email, password, phone || undefined);
        showToast("Registrasi berhasil! Selamat datang di PetHouse.");
      }
      // Kalau user tiba di sini lewat ProtectedRoute (mis. menekan "Buat Janji Klinik"
      // saat belum login), kembalikan ke halaman yang ia tuju semula. Tanpa redirect,
      // user selalu dilempar ke /akun.
      const redirect = searchParams.get("redirect");
      navigate(redirect ? decodeURIComponent(redirect) : ROUTES.account);
    } catch (error: any) {
      showToast(error.message || "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section tone="background" spacing="py-space-2xl">
      <div className="mx-auto max-w-md">
        <div className="rounded-2xl bg-surface-container p-space-xl shadow-md">
          <div className="mb-space-lg text-center">
            <div className="mx-auto mb-space-md flex h-16 w-16 items-center justify-center rounded-full bg-primary-container">
              <Icon name="pets" className="text-4xl text-on-primary-container" />
            </div>
            <h1 className="text-headline-lg text-on-surface">
              {isLogin ? "Masuk ke PetHouse" : "Daftar Akun Baru"}
            </h1>
            <p className="mt-2 text-body-md text-on-surface-variant">
              {isLogin ? "Selamat datang kembali! Masukkan kredensial Anda." : "Buat akun untuk mulai merawat anabul Anda."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-space-md">
            {!isLogin && (
              <div>
                <label htmlFor="name" className="mb-2 block text-label-lg text-on-surface">
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-body-lg text-on-surface focus:border-primary focus:outline-none"
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-label-lg text-on-surface">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-body-lg text-on-surface focus:border-primary focus:outline-none"
                placeholder="contoh@email.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-label-lg text-on-surface">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-body-lg text-on-surface focus:border-primary focus:outline-none"
                placeholder="Minimal 6 karakter"
                required
                minLength={6}
              />
            </div>

            {!isLogin && (
              <div>
                <label htmlFor="phone" className="mb-2 block text-label-lg text-on-surface">
                  No. Telepon (Opsional)
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-outline bg-surface px-4 py-3 text-body-lg text-on-surface focus:border-primary focus:outline-none"
                  placeholder="+62 812-3456-7890"
                />
              </div>
            )}

            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading ? "Memuat..." : isLogin ? "Masuk" : "Daftar"}
            </Button>
          </form>

          <div className="mt-space-lg text-center">
            <p className="text-body-md text-on-surface-variant">
              {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="font-semibold text-primary hover:underline"
              >
                {isLogin ? "Daftar sekarang" : "Masuk di sini"}
              </button>
            </p>
          </div>

          <div className="mt-space-md text-center">
            <Link to={ROUTES.home} className="text-body-sm text-on-surface-variant hover:text-primary">
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
