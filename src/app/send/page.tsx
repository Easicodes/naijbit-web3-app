"use client";

import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useWallet } from "../../store/WalletContext";
import { useToast } from "../../components/Toast";

import { auth, db } from "../../lib/firebase";
import {
  doc,
  updateDoc,
  increment,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

export default function SendPage() {
  const { balance } = useWallet();
  const { showToast } = useToast();

  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const [step, setStep] = useState<
    "idle" | "sending" | "broadcasting" | "confirming" | "success" | "error"
  >("idle");

  const handleSend = async () => {
    if (loading) return;

    setLoading(true);
    setShowModal(true);
    setStep("sending");

    try {
      const value = Number(amount);

      if (!recipient) throw new Error("Enter recipient");
      if (!value || value <= 0) throw new Error("Invalid amount");
      if (value > balance) throw new Error("Insufficient balance");

      const user = auth.currentUser;
      if (!user) throw new Error("Not authenticated");

      const walletRef = doc(db, "users", user.uid);
      const txRef = collection(db, "users", user.uid, "transactions");

      // STEP 1
      await new Promise((r) => setTimeout(r, 600));
      setStep("broadcasting");

      // STEP 2
      await new Promise((r) => setTimeout(r, 600));
      setStep("confirming");

      // ACTUAL FIRESTORE UPDATE (IMPORTANT FIX)
      await updateDoc(walletRef, {
        balance: increment(-value),
      });

      await addDoc(txRef, {
        type: "debit",
        amount: value,
        recipient,
        date: new Date().toISOString(),
        createdAt: serverTimestamp(),
      });

      // STEP 3
      await new Promise((r) => setTimeout(r, 500));
      setStep("success");

      showToast("✔ Transfer successful", "success");

      setAmount("");
      setRecipient("");
    } catch (err: any) {
      setStep("error");
      showToast(err.message || "Transaction failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setStep("idle");
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen text-white p-6 md:p-10">

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-6">
          Send Money
        </h1>

        {/* BALANCE */}
        <div className="bg-[#1E2329] border border-white/10 rounded-2xl p-6 mb-6">
          <p className="text-gray-400 text-sm">Available Balance</p>
          <h2 className="text-3xl font-bold">
            ₦{Number(balance || 0).toLocaleString()}
          </h2>
        </div>

        {/* FORM */}
        <div className="bg-[#1E2329] border border-white/10 rounded-2xl p-6 space-y-4">

          <input
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Recipient"
            className="w-full bg-[#2B3139] text-white px-4 py-3 rounded-xl border border-white/10 outline-none"
          />

          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            type="number"
            className="w-full bg-[#2B3139] text-white px-4 py-3 rounded-xl border border-white/10 outline-none"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="w-full py-3 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-300 transition"
          >
            {loading ? "Processing..." : "Send Money"}
          </button>

        </div>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]">

          <div className="bg-[#1E2329] w-[90%] max-w-md rounded-2xl p-6 border border-white/10">

            <h2 className="text-lg font-bold text-center mb-4">
              Transaction Status
            </h2>

            <div className="text-center mb-4 text-sm text-gray-300">
              {step === "sending" && "⏳ Sending transaction..."}
              {step === "broadcasting" && "📡 Broadcasting to network..."}
              {step === "confirming" && "🔄 Confirming transaction..."}
              {step === "success" && "✅ Transaction successful"}
              {step === "error" && "❌ Transaction failed"}
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden mb-6">
              <div
                className={`h-full transition-all duration-500 ${
                  step === "sending"
                    ? "w-1/4 bg-yellow-400"
                    : step === "broadcasting"
                    ? "w-2/4 bg-blue-400"
                    : step === "confirming"
                    ? "w-3/4 bg-purple-400"
                    : step === "success"
                    ? "w-full bg-green-400"
                    : step === "error"
                    ? "w-full bg-red-400"
                    : "w-0"
                }`}
              />
            </div>

            {step === "success" && (
              <button
                onClick={closeModal}
                className="w-full py-2 rounded-lg bg-yellow-400 text-black font-semibold"
              >
                Close
              </button>
            )}

            {step === "error" && (
              <button
                onClick={closeModal}
                className="w-full py-2 rounded-lg bg-red-500 text-white font-semibold"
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