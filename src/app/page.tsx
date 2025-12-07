"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import ReCAPTCHA from "react-google-recaptcha";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  // tambahan untuk session
  const [session, setSession] = useState<any>(null);

  // --------------------------
  // GABUNGAN: SESSION LISTENER
  // --------------------------
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
    };

    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);
  // --------------------------


  const handleLogin = async () => {
    if (!email || !password) {
      alert("Semua field wajib diisi!");
      return;
}

    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert("Login gagal: " + error.message);
      return;
    }

    alert("Login berhasil!");
    router.push("/dashboard");
  };

  const handleGoogleLogin = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/auth/callback` },
  });

  if (error) alert(error.message);
};


  const handleResetPassword = async () => {
    if (!email) {
      alert("Masukkan email terlebih dahulu untuk mengatur ulang password.");
      return;
    }

    setResetLoading(true);

    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/reset-password`
        : undefined;

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });

    setResetLoading(false);

    if (error) {
      alert("Gagal mengirim tautan reset: " + error.message);
      return;
    }

    alert("Tautan reset password telah dikirim ke email kamu.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow w-96">
        <h1 className="text-2xl font-bold mb-5 text-center">Login</h1>

        {/* EMAIL */}
        {loading ? (
          <Skeleton className="w-full h-10 mb-3" />
        ) : (
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        )}

        {/* PASSWORD */}
        {loading ? (
          <Skeleton className="w-full h-10 mb-4" />
        ) : (
          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 rounded mb-4"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}

        {/* RECAPTCHA */}


        <div className="flex flex-col gap-4">
          {/* Button Google */}
          <button
            onClick={handleGoogleLogin}
            className="w-full border flex items-center justify-center gap-3 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
              className="w-5 h-5"
            />
            Daftar / Login dengan Google
          </button>

          {/* BUTTON LOGIN */}
          <button
            onClick={handleLogin}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </div>

        <div className="text-center mt-3">
          <button
            type="button"
            onClick={handleResetPassword}
            className="text-sm text-blue-600 hover:underline disabled:text-blue-300"
            disabled={resetLoading || loading}
          >
            {resetLoading ? "Mengirim tautan..." : "Lupa password?"}
          </button>
        </div>
      </div>
    </div>
  );
}
