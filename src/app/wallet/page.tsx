"use client";

import DashboardLayout from "../../components/DashboardLayout";
import { useWallet } from "../../store/WalletContext";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";

export default function WalletPage() {
  const { balance, transactions } = useWallet();

  // 🔥 Animated balance (Binance-style)
  const animatedBalance = useAnimatedNumber(Number(balance || 0));

  return (
    <DashboardLayout>
      <div className="min-h-screen text-white p-6 md:p-10">

        {/* BALANCE */}
        <h1 className="text-3xl font-bold mb-4">Wallet</h1>

        <div className="bg-[#1E2329] border border-white/10 rounded-2xl p-6 mb-6">

          <p className="text-gray-400 text-sm">Current Balance</p>

          {/* 🔥 ANIMATED VALUE */}
          <h2 className="text-3xl font-bold">
            ₦{Math.floor(animatedBalance).toLocaleString()}
          </h2>

        </div>

        {/* TRANSACTIONS HISTORY */}
        <h2 className="text-xl font-semibold mb-3">
          Transaction History
        </h2>

        <div className="space-y-3">

          {transactions.length === 0 && (
            <p className="text-gray-400 text-sm">
              No transactions yet
            </p>
          )}

          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex justify-between items-center p-4 bg-[#1E2329] border border-white/10 rounded-xl"
            >

              {/* LEFT SIDE */}
              <div>
                <p className="text-sm text-gray-300">
                  {tx.recipient || "Wallet Transaction"}
                </p>
                <p className="text-xs text-gray-500">
                  {tx.date}
                </p>
              </div>

              {/* RIGHT SIDE */}
              <p
                className={`font-bold ${
                  tx.type === "debit"
                    ? "text-red-400"
                    : "text-green-400"
                }`}
              >
                {tx.type === "debit" ? "-" : "+"}
                ₦{Number(tx.amount || 0).toLocaleString()}
              </p>

            </div>
          ))}

        </div>

      </div>
    </DashboardLayout>
  );
}