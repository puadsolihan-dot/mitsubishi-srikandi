import { Button } from "@/components/ui/button";
import { useIsCallerAdmin, useWhoAmI } from "@/hooks/useQueries";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { AlertTriangle, Loader2, ShieldCheck, User } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Toaster } from "sonner";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { login, identity } = useInternetIdentity();
  const [checking, setChecking] = useState(false);
  const [denied, setDenied] = useState(false);

  const { data: whoAmI } = useWhoAmI();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const isLoggedIn = !!identity;

  // After login, check admin status and redirect
  useEffect(() => {
    if (!isLoggedIn) {
      setDenied(false);
      return;
    }
    if (adminLoading) {
      setChecking(true);
      return;
    }
    setChecking(false);
    if (isAdmin) {
      toast.success("Login berhasil! Selamat datang.");
      navigate({ to: "/admin/dashboard" });
    } else {
      setDenied(true);
    }
  }, [isLoggedIn, isAdmin, adminLoading, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch {
      toast.error("Login gagal. Silakan coba lagi.");
    }
  };

  const principalShort = whoAmI
    ? `${whoAmI.slice(0, 8)}...${whoAmI.slice(-6)}`
    : null;

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#262729] p-4"
      data-ocid="admin.login_page"
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[#CC0000] flex items-center justify-center mb-4">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white text-2xl font-bold tracking-tight">
            Admin Panel
          </h1>
          <p className="text-[#999] text-sm mt-1">Mitsubishi Srikandi Subang</p>
        </div>

        {/* Login Card */}
        <div className="bg-white p-6">
          {/* Identity Caller Card */}
          <div className="mb-5 border border-[#e5e7eb] p-3 bg-[#f9f9f9]">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#CC0000]" />
              <span className="text-xs font-semibold text-[#262729] uppercase tracking-wide">
                Identitas Caller
              </span>
            </div>
            {isLoggedIn && whoAmI ? (
              <div>
                <p className="text-xs text-[#555] mb-1">Principal ID:</p>
                <p className="text-xs font-mono text-[#262729] break-all leading-relaxed">
                  {whoAmI}
                </p>
                <p className="text-xs text-[#CC0000] mt-1 font-medium">
                  ● Terhubung
                </p>
              </div>
            ) : (
              <div>
                <p className="text-xs font-mono text-[#999]">
                  {principalShort || "Belum login"}
                </p>
                <p className="text-xs text-[#aaa] mt-1">● Tidak terhubung</p>
              </div>
            )}
          </div>

          {/* Denied Message */}
          {denied && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-700">
                  Akses Ditolak
                </p>
                <p className="text-xs text-red-600 mt-0.5">
                  Principal Anda tidak memiliki akses admin. Hubungi Super
                  Admin.
                </p>
              </div>
            </div>
          )}

          {/* Login Button */}
          {!isLoggedIn ? (
            <Button
              className="w-full bg-[#CC0000] hover:bg-[#aa0000] text-white font-semibold h-11"
              onClick={handleLogin}
              type="button"
              data-ocid="admin.login_button"
            >
              Masuk dengan Internet Identity
            </Button>
          ) : checking || adminLoading ? (
            <div className="flex items-center justify-center gap-2 py-2">
              <Loader2 className="w-5 h-5 animate-spin text-[#CC0000]" />
              <span className="text-sm text-[#555]">Memeriksa akses...</span>
            </div>
          ) : denied ? (
            <Button
              variant="outline"
              className="w-full border-[#CC0000] text-[#CC0000] hover:bg-red-50 h-11"
              onClick={() => {
                setDenied(false);
                handleLogin();
              }}
              type="button"
              data-ocid="admin.retry_login_button"
            >
              Coba Akun Lain
            </Button>
          ) : null}

          <p className="text-xs text-center text-[#aaa] mt-4">
            Hanya Internet Identity yang diizinkan
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-[#666] text-xs mt-6">
          © {new Date().getFullYear()} Mitsubishi Srikandi Subang
        </p>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}
