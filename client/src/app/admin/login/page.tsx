"use client";

import { loginAdmin } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [cursorPosition, setCursorPosition] = useState({
    x: -500,
    y: -500,
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setError("");

    try {
      await loginAdmin(email, password);
      router.push("/admin/dashboard");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main
      onMouseMove={(event) => {
        if ((event.target as HTMLElement).closest("[data-login-card]")) {
          return;
        }

        const rect = event.currentTarget.getBoundingClientRect();

        setCursorPosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }}
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#eeeade] px-6 py-12"
    >
      {/* Cursor-following Warm Sunlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute h-[350px] w-[350px] rounded-full bg-[#f5d98b]/30 blur-[90px] transition-[transform] duration-200 ease-out"
          style={{
            transform: `translate3d(${cursorPosition.x - 175}px, ${cursorPosition.y - 175}px, 0)`,
          }}
        />
      </div>

      {/* Background Gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Forest Green Accent - Top Left */}
        <div className="absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#102c20]/20 blur-[100px]" />

        {/* Olive Green Accent - Bottom Right */}
        <div className="absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full bg-[#77752f]/20 blur-[120px]" />

        {/* Soft Green Center Glow */}
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#102c20]/[0.06] blur-[100px]" />

        {/* Base Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#e5e8d9] via-[#eeeade] to-[#e8e3d2]" />
      </div>

      {/* Green Decorative Pattern */}
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-[#102c20] opacity-[0.06]"
        viewBox="0 0 1200 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="0" cy="0" r="280" stroke="currentColor" strokeWidth="1" />
        <circle cx="0" cy="0" r="320" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="1200"
          cy="900"
          r="300"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle
          cx="1200"
          cy="900"
          r="340"
          stroke="currentColor"
          strokeWidth="1"
        />

        <path
          d="M0 300 Q300 100 600 300 T1200 300"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0 340 Q300 140 600 340 T1200 340"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* Left Botanical Branch */}
      <svg
        className="pointer-events-none absolute -left-16 top-0 -z-10 h-[380px] w-[280px] -rotate-12 text-[#77752f] opacity-[0.12] sm:h-[480px] sm:w-[350px]"
        viewBox="0 0 300 400"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 380 C90 300 110 220 150 20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M105 250 C55 245 35 210 35 180 C80 185 105 210 105 250Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M120 190 C160 175 180 140 170 105 C135 120 115 150 120 190Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M135 125 C90 115 75 80 85 50 C125 65 140 90 135 125Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M95 280 C60 260 55 230 65 210"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M150 85 C180 75 195 50 190 25"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>

      {/* Right Botanical Branch */}
      <svg
        className="pointer-events-none absolute -bottom-20 -right-20 -z-10 h-[420px] w-[300px] rotate-[25deg] text-[#77752f] opacity-[0.10] sm:h-[520px] sm:w-[380px]"
        viewBox="0 0 300 400"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M40 380 C90 300 110 220 150 20"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M105 250 C55 245 35 210 35 180 C80 185 105 210 105 250Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M120 190 C160 175 180 140 170 105 C135 120 115 150 120 190Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M135 125 C90 115 75 80 85 50 C125 65 140 90 135 125Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Login Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Branding */}
        <div className="mb-10 text-center">
          <h1 className="font-serif text-4xl font-medium tracking-[0.25em] text-[#102c20]">
            OBREN
          </h1>

          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-[#77752f]">
            Administration
          </p>
        </div>

        {/* Floating Login Card */}
        <div className="rounded-2xl border border-white/60 bg-[#faf8f1]/90 p-8 shadow-[0_20px_60px_rgba(16,44,32,0.10)] backdrop-blur-md sm:p-12">
          <div className="mb-10">
            <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.3em] text-[#c5ac63]">
              Welcome Back
            </p>

            <h2 className="font-serif text-3xl font-normal text-[#29251f]">
              Sign In
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#71695e]">
              Enter your credentials to access your store.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#77752f]"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="admin@example.com"
                className="w-full rounded-lg border border-[#e8e2d4] bg-white/70 px-4 py-3.5 text-sm text-[#29251f] outline-none transition focus:border-[#c5ac63] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#77752f]"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Enter your password"
                className="w-full rounded-lg border border-[#e8e2d4] bg-white/70 px-4 py-3.5 text-sm text-[#29251f] outline-none transition focus:border-[#c5ac63] focus:bg-white"
              />
            </div>

            {error && (
              <p className="text-sm text-red-700" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 w-full rounded-lg bg-[#102c20] px-6 py-4 text-[10px] font-medium uppercase tracking-[0.25em] text-[#f2eedf] transition duration-300 hover:bg-[#77752f] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-[9px] uppercase tracking-[0.2em] text-[#71695e]">
          OBREN STORE · ADMINISTRATION
        </p>
      </div>
    </main>
  );
}
