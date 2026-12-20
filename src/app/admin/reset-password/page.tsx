"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

function EyeButton({ shown, onClick }: { shown: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      tabIndex={-1}
      onClick={onClick}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
      aria-label={shown ? "Hide password" : "Show password"}
    >
      {shown ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  );
}

export default function AdminResetPasswordPage() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get("token") || "");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg("");
    if (password.length < 8) { setStatus("error"); setErrMsg("Password must be at least 8 characters."); return; }
    if (password !== confirm) { setStatus("error"); setErrMsg("Passwords do not match."); return; }
    setStatus("loading");
    try {
      const res = await fetch("/api/admin/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not reset password");
      setStatus("done");
    } catch (err: unknown) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "Could not reset password");
    }
  };

  const inputCls =
    "w-full px-4 py-3 pr-12 rounded-xl bg-white border border-gray-200 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a1464] focus:border-transparent transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#eef2ff" }}>
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src="/images/logo.jpeg" alt="Fusionera Logo" className="h-14 w-auto object-contain" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Set New Password</h1>
        </div>

        <div className="bg-white rounded-2xl border border-[#e0e4f0] p-8 shadow-sm">
          {status === "done" ? (
            <div className="text-center">
              <div className="text-4xl mb-3">✅</div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Password updated</h2>
              <p className="text-sm text-gray-600 mb-6">You can now sign in with your new password.</p>
              <Link href="/admin" className="inline-block px-6 py-3 rounded-xl text-white font-semibold text-sm" style={{ background: "#e84030" }}>
                Go to sign in
              </Link>
            </div>
          ) : !token ? (
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-6">This reset link is invalid. Please request a new one.</p>
              <Link href="/admin/forgot-password" className="text-sm font-semibold" style={{ color: "#1a1464" }}>
                Request a new link
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">New password</label>
                <div className="relative">
                  <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" required className={inputCls} />
                  <EyeButton shown={show} onClick={() => setShow((v) => !v)} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1.5">Confirm password</label>
                <div className="relative">
                  <input type={showConfirm ? "text" : "password"} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter new password" required className={inputCls} />
                  <EyeButton shown={showConfirm} onClick={() => setShowConfirm((v) => !v)} />
                </div>
              </div>
              {status === "error" && (
                <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-600">
                  {errMsg}{" "}
                  {errMsg.includes("expired") && (
                    <Link href="/admin/forgot-password" className="underline font-semibold">Request a new link</Link>
                  )}
                </div>
              )}
              <button type="submit" disabled={status === "loading"} className="w-full py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide transition-all hover:opacity-90 disabled:opacity-50" style={{ background: "#e84030" }}>
                {status === "loading" ? "Saving..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
