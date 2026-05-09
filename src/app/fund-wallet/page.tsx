"use client";

import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useWallet } from "../../store/WalletContext";
import { auth, db } from "../../lib/firebase";
import {
  doc,
  updateDoc,
  increment,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

export default function FundWalletPage() {
  const { balance } = useWallet();
  const animatedBalance = useAnimatedNumber(Number(balance || 0));

  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 SAME MODAL SYSTEM AS SEND PAGE
  const [showModal, setShowModal] = useState(false);

  const [step, setStep] = useState<
    "idle" | "processing" | "confirming" | "success" | "error"
  >("idle");

  const [lastAmount, setLastAmount] = useState(0);

  const handleFund = async () => {
    const value = Number(amount);

    if (!value || value <= 0) return;

    setLoading(true);
    setShowModal(true);
    setStep("processing");

    try {
      const user = auth.currentUser;
      if (!user) throw new Error("Not logged in");

      const walletRef = doc(db, "users", user.uid);
      const txRef = collection(db, "users", user.uid, "transactions");

      // STEP 1 (same as send page feel)
      await new Promise((r) => setTimeout(r, 700));
      setStep("confirming");

      // UPDATE BALANCE
      await updateDoc(walletRef, {
        balance: increment(value),
      });

      // ADD TRANSACTION
      await addDoc(txRef, {
        type: "credit",
        amount: value,
        recipient: "Wallet Fund",
        date: new Date().toISOString(),
        createdAt: serverTimestamp(),
      });

      setLastAmount(value);

      await new Promise((r) => setTimeout(r, 600));
      setStep("success");

      setAmount("");

    } catch (err) {
      setStep("error");
    }

    setLoading(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setStep("idle");
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen flex items-center justify-center text-white">

        <div className="w-full max-w-lg bg-slate-900/70 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">

          <h1 className="text-3xl font-bold mb-2">Fund Wallet</h1>
          <p className="text-gray-400 mb-6">Add funds instantly</p>

          {/* INPUT */}
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-4 rounded-xl bg-slate-800 text-white border border-white/10"
          />

          {/* BUTTON */}
          <button
            onClick={handleFund}
            disabled={loading}
            className="w-full mt-5 py-4 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
          >
            {loading ? "Processing..." : "Fund Wallet"}
          </button>

          {/* ANIMATED BALANCE */}
          <p className="mt-4 text-sm text-gray-400">
            Balance: ₦{Math.floor(animatedBalance).toLocaleString()}
          </p>

        </div>
      </div>

      {/* ================= MODAL (SEND PAGE STYLE) ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]">

          <div className="bg-[#1E2329] w-[90%] max-w-md rounded-2xl p-6 border border-white/10">

            <h2 className="text-lg font-bold text-center mb-4">
              Funding Status
            </h2>

            {/* STEP TEXT */}
            <div className="text-center mb-4 text-sm text-gray-300">

              {step === "processing" && "⏳ Processing deposit..."}
              {step === "confirming" && "🔄 Updating wallet balance..."}
              {step === "success" && "✅ Wallet funded successfully"}
              {step === "error" && "❌ Transaction failed"}

            </div>

            {/* PROGRESS BAR */}
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-6">
              <div
                className={`h-full transition-all duration-500 ${
                  step === "processing"
                    ? "w-1/3 bg-yellow-400"
                    : step === "confirming"
                    ? "w-2/3 bg-blue-400"
                    : step === "success"
                    ? "w-full bg-green-400"
                    : step === "error"
                    ? "w-full bg-red-400"
                    : "w-0"
                }`}
              />
            </div>

            {/* SUCCESS ICON */}
            {step === "success" && (
              <div className="flex justify-center mb-4">
                <div className="text-green-400 text-5xl animate-bounce">
                  ✔
                </div>
              </div>
            )}

            {/* CLOSE BUTTON */}
            {(step === "success" || step === "error") && (
              <button
                onClick={closeModal}
                className="w-full py-2 rounded-lg bg-yellow-400 text-black font-semibold"
              >
                Close
              </button>
            )}

            {(step !== "success" && step !== "error") && (
              <button
                disabled
                className="w-full py-2 rounded-lg bg-gray-600 text-white"
              >
                Processing...
              </button>
            )}

          </div>
        </div>
      )}

    </DashboardLayout>
  );
}