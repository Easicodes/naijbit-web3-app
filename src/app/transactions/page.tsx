"use client";

import DashboardLayout from "../../components/DashboardLayout";
import { useWallet } from "../../store/WalletContext";

export default function TransactionsPage() {
  const { transactions } = useWallet();

  return (
    <DashboardLayout>
      <div className="min-h-screen text-white p-6 md:p-10">

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-6">
          Transactions
        </h1>

        {/* LIST */}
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

              {/* RIGHT SIDE (FIXED LOGIC) */}
              <div className="text-right">

                {/* LABEL */}
                <p
                  className={`text-xs mb-1 ${
                    tx.type === "debit"
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {tx.type === "debit" ? "DEBIT" : "CREDIT"}
                </p>

                {/* AMOUNT */}
                <p
                  className={`font-bold ${
                    tx.type === "debit"
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {tx.type === "debit" ? "-" : "+"}
                  ₦{tx.amount.toLocaleString()}
                </p>

              </div>

            </div>
          ))}

        </div>
      </div>
    </DashboardLayout>
  );
}