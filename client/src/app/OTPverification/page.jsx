"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function VerifyOtp() {
  const router = useRouter();
  const inputRef = useRef(null);

  const [otp, setOtp] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'error' | 'success'
  const [errorMsg, setErrorMsg] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedEmail = sessionStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);
  // Countdown timer
  useEffect(() => {
    if (resendTimer <= 0) {
      setCanResend(true);
      return;
    }
    const id = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  // ── API: Verify OTP ──────────────────────────────────────────────────────────
  const verifyOtp = async (code) => {
    setStatus("loading");
    setErrorMsg("");
    try {
      await axios.post("http://localhost:5000/user/verify-otp", {
        otp: code,
        email: email,
      });

      setStatus("success");
      setTimeout(() => router.push("/"), 1200);
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Invalid OTP. Please try again.";
      setErrorMsg(msg);
      setStatus("error");
      setOtp("");
      inputRef.current?.focus();
    }
  };

  // ── API: Resend OTP ──────────────────────────────────────────────────────────
  const resendOtp = async () => {
    setResendLoading(true);
    setResendSuccess(false);
    setErrorMsg("");
    setStatus("idle");
    try {
      await axios.post("http://localhost:5000/user/resend-otp", {
        email: email,
      });

      setResendSuccess(true);
      setCanResend(false);
      setResendTimer(30);
      setOtp("");
      inputRef.current?.focus();
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Failed to resend OTP. Try again.";
      setErrorMsg(msg);
    } finally {
      setResendLoading(false);
    }
  };

  const handleChange = (e) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(val);
    setStatus("idle");
    setErrorMsg("");
    if (val.length === 6) verifyOtp(val);
  };

  const isLoading = status === "loading";
  const isSuccess = status === "success";
  const isError = status === "error";

  return (
    <div
      className="min-h-screen bg-[#f5f2ee] flex items-center justify-center p-4"
      style={{
        backgroundImage: "radial-gradient(#ccc9c3 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div
        className="bg-white border border-stone-200 rounded-2xl p-8 w-full max-w-sm"
        style={{ boxShadow: "4px 4px 0 #d1cec9" }}
      >
        {/* Header */}
        <div className="mb-7">
          <span className="inline-block text-[11px] font-mono uppercase tracking-widest text-stone-400 border border-stone-200 bg-stone-50 px-3 py-1 rounded-full mb-4">
            Verification
          </span>
          <h1 className="text-[22px] font-semibold text-stone-900 leading-tight">
            Enter your code
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            We sent a 6-digit OTP to your registered number.
          </p>
        </div>

        {/* Single OTP input */}
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            autoComplete="one-time-code"
            autoFocus
            disabled={isLoading || isSuccess}
            value={otp}
            onChange={handleChange}
            placeholder="——————"
            className={[
              "w-full h-14 rounded-xl border text-center font-mono text-2xl tracking-[0.5em] pl-4",
              "outline-none transition-all duration-150",
              "placeholder:text-stone-300 placeholder:tracking-[0.35em] placeholder:text-xl",
              isError
                ? "border-red-400 bg-red-50 text-red-700 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                : isSuccess
                  ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                  : "border-stone-200 bg-stone-50 text-stone-900 focus:border-stone-900 focus:bg-white focus:ring-2 focus:ring-stone-200",
            ].join(" ")}
          />

          {/* Right icon */}
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            {isLoading && (
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-stone-400 inline-block animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </span>
            )}
            {isSuccess && (
              <span className="text-emerald-500 text-lg font-bold">✓</span>
            )}
            {isError && <span className="text-red-400 text-lg">✕</span>}
          </span>
        </div>

        {/* Error message */}
        {isError && errorMsg && (
          <p className="mt-2.5 text-xs text-red-600 font-medium flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
            {errorMsg}
          </p>
        )}

        {/* Resend success message */}
        {resendSuccess && (
          <p className="mt-2.5 text-xs text-emerald-600 font-medium flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
            New OTP sent successfully.
          </p>
        )}

        {/* Resend section — shown after error or timer */}
        {(isError || canResend || resendTimer > 0) && !isSuccess && (
          <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm text-stone-400">
              {canResend ? (
                "Didn't receive it?"
              ) : (
                <>
                  Resend in{" "}
                  <span className="font-mono text-stone-500 font-medium">
                    {resendTimer}s
                  </span>
                </>
              )}
            </span>
            <button
              onClick={resendOtp}
              disabled={!canResend || resendLoading}
              className={[
                "text-sm font-semibold underline underline-offset-2 transition-opacity",
                canResend && !resendLoading
                  ? "text-stone-800 hover:opacity-70 cursor-pointer"
                  : "text-stone-300 cursor-not-allowed no-underline",
              ].join(" ")}
            >
              {resendLoading ? "Sending..." : "Resend OTP"}
            </button>
          </div>
        )}

        {/* Success state */}
        {isSuccess && (
          <div className="mt-5 flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
            <span className="text-emerald-500 font-bold text-base">✓</span>
            <p className="text-sm text-emerald-700 font-medium">
              Verified! Redirecting…
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
