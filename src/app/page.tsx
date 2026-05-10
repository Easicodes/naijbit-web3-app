"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  loginWithGoogle,
  loginWithEmail,
  signupWithEmail,
} from "../lib/auth";

export default function LandingPage() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Animated counters
  const [assetsTracked, setAssetsTracked] = useState(0);
  const [users, setUsers] = useState(0);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    let assets = 0;
    let usersCount = 0;
    let uptimeValue = 0;

    const interval = setInterval(() => {
      if (assets < 10) assets += 1;
      if (usersCount < 5000) usersCount += 250;
      if (uptimeValue < 24) uptimeValue += 1;

      setAssetsTracked(assets);
      setUsers(usersCount);
      setUptime(uptimeValue);

      if (assets >= 10 && usersCount >= 5000 && uptimeValue >= 24) {
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      await loginWithGoogle();
      router.replace("/dashboard");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async () => {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      if (isSignup) {
        await signupWithEmail(email, password);
      } else {
        await loginWithEmail(email, password);
      }

      router.replace("/dashboard");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 md:w-[520px] md:h-[520px] bg-green-300/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-72 h-72 md:w-[460px] md:h-[460px] bg-emerald-200/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 left-1/3 w-72 h-72 md:w-[400px] md:h-[400px] bg-lime-100/30 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-white/80 border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
              NaijBit
            </h1>
            <p className="text-xs text-gray-500">Secure. Fast. Smart.</p>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="px-4 sm:px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 md:pt-20 pb-16">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-medium mb-6">
              🚀 Smart Crypto Portfolio Simulator
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Manage Your{" "}
              <span className="bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 bg-clip-text text-transparent">
                Digital Assets
              </span>{" "}
              with Confidence
            </h2>

            <p className="mt-6 text-base sm:text-lg text-gray-700 leading-relaxed max-w-xl bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm">
              Fund your wallet in Naira, track BTC and ETH, and manage your
              portfolio with a professional fintech dashboard.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setOpen(true)}
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-semibold shadow-xl hover:scale-105 transition-transform"
              >
                Get Started
              </button>

              <a
                href="https://www.coingecko.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-2xl font-semibold shadow-sm transition text-center bg-white text-gray-900 border-2 border-gray-300 hover:bg-gray-50 hover:border-green-400"
                style={{ color: "#111827" }}
              >
                Live Crypto Prices
              </a>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  ₦{assetsTracked}M+
                </p>
                <p className="text-xs sm:text-sm text-gray-500">
                  Assets Tracked
                </p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  {users.toLocaleString()}+
                </p>
                <p className="text-xs sm:text-sm text-gray-500">Demo Users</p>
              </div>

              <div>
                <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  {uptime}/7
                </p>
                <p className="text-xs sm:text-sm text-gray-500">Access</p>
              </div>
            </div>
          </div>

          {/* Right Preview Card */}
          <div>
            <div className="bg-white backdrop-blur-xl border border-gray-100 shadow-2xl rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#4B5563" }}
                  >
                    Portfolio Balance
                  </p>

                  <h3
                    className="text-3xl sm:text-4xl font-bold"
                    style={{ color: "#111827" }}
                  >
                    ₦1,250,000
                  </h3>
                </div>

                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                  +12.5%
                </span>
              </div>

              <div className="space-y-4">
                {[
                  ["Bitcoin (BTC)", "$65,000"],
                  ["Ethereum (ETH)", "$3,500"],
                  ["Naira Wallet", "₦250,000"],
                ].map(([name, value]) => (
                  <div
                    key={name}
                    className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex justify-between items-center"
                  >
                    <span className="text-gray-700">{name}</span>
                    <span className="font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setOpen(true)}
                className="mt-8 w-full py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-2xl font-semibold shadow-lg hover:scale-[1.02] transition"
              >
                Open Wallet
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center pb-8 text-sm text-gray-500 px-4">
        Final Year Project • NaijBit Crypto Wallet Platform
      </footer>

      {/* Auth Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm p-4 flex items-center justify-center overflow-y-auto">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>

            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: "#111827" }}
            >
              {isSignup ? "Create Account" : "Welcome Back"}
            </h3>

            <p
              className="mb-6"
              style={{ color: "#4B5563" }}
            >
              {isSignup
                ? "Create your NaijBit account."
                : "Sign in to access your wallet."}
            </p>

            {/* Tabs */}
            <div className="grid grid-cols-2 bg-gray-100 rounded-xl p-1 mb-6">
              <button
                onClick={() => setIsSignup(true)}
                className={`py-2 rounded-lg font-medium transition ${
                  isSignup
                    ? "bg-white shadow text-gray-900"
                    : "text-gray-500"
                }`}
              >
                Sign Up
              </button>

              <button
                onClick={() => setIsSignup(false)}
                className={`py-2 rounded-lg font-medium transition ${
                  !isSignup
                    ? "bg-white shadow text-gray-900"
                    : "text-gray-500"
                }`}
              >
                Sign In
              </button>
            </div>

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-green-500 text-gray-900 bg-white"
            />

            <button
              onClick={handleEmailAuth}
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-semibold shadow-lg disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : isSignup
                ? "Create Account"
                : "Sign In"}
            </button>

            <div className="my-5 flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-gray-400">OR</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-3 border border-gray-200 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-50 transition disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Continue with Google"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}