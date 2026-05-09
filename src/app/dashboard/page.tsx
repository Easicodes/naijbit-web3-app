"use client";

import { useWallet } from "../../store/WalletContext";
import { useAuth } from "../../store/AuthContext";
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function Dashboard() {
  const { user } = useAuth();
  const { balance, transactions } = useWallet();

  const animatedBalance = useAnimatedNumber(Number(balance || 0));

  // Fake mini chart data (you can later replace with real history)
  const chartData = (transactions || [])
    .slice(-10)
    .map((t: any, i: number) => ({
      name: i,
      value: Number(t.amount || 0),
    }));

  return (
    <div className="text-white w-full p-6 md:p-10 space-y-8 bg-[#0B0E11]">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            Welcome, {user?.email}
          </h1>
          <p className="text-gray-400 text-sm">
            Binance-style Wallet Dashboard
          </p>
        </div>

        {/* LIVE TICKER (FAKE PRICES FOR NOW) */}
        <div className="flex gap-3 text-sm text-gray-300">
          <span className="bg-[#161a22] px-3 py-1 rounded-lg">BTC +2.4%</span>
          <span className="bg-[#161a22] px-3 py-1 rounded-lg">ETH +1.1%</span>
          <span className="bg-[#161a22] px-3 py-1 rounded-lg">USDT Stable</span>
        </div>

      </div>

      {/* ================= TOP CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* BALANCE */}
        <div className="bg-[#161a22] border border-white/10 rounded-2xl p-6">
          <p className="text-gray-400 text-sm">Wallet Balance</p>
          <h2 className="text-3xl font-bold mt-2">
            ₦{Math.floor(animatedBalance).toLocaleString()}
          </h2>
        </div>

        {/* TRANSACTIONS */}
        <div className="bg-[#161a22] border border-white/10 rounded-2xl p-6">
          <p className="text-gray-400 text-sm">Transactions</p>
          <h2 className="text-3xl font-bold mt-2">
            {transactions?.length || 0}
          </h2>
        </div>

        {/* STATUS */}
        <div className="bg-[#161a22] border border-white/10 rounded-2xl p-6">
          <p className="text-gray-400 text-sm">Account Status</p>
          <h2 className="text-green-400 text-xl font-bold mt-2">
            Active
          </h2>
        </div>

      </div>

      {/* ================= CHART + ACTIVITY ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* CHART */}
        <div className="lg:col-span-2 bg-[#161a22] border border-white/10 rounded-2xl p-6">

          <h3 className="text-lg font-semibold mb-4">
            Wallet Activity
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#F0B90B"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* RECENT ACTIVITY */}
        <div className="bg-[#161a22] border border-white/10 rounded-2xl p-6">

          <h3 className="text-lg font-semibold mb-4">
            Recent Activity
          </h3>

          <div className="space-y-3 max-h-64 overflow-y-auto">

            {transactions?.slice(0, 6).map((tx: any) => (
              <div
                key={tx.id}
                className="flex justify-between border-b border-white/5 pb-2"
              >

                <div>
                  <p className="text-sm">
                    {tx.recipient || "Wallet"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {tx.date}
                  </p>
                </div>

                <div
                  className={
                    tx.type === "debit"
                      ? "text-red-400"
                      : "text-green-400"
                  }
                >
                  {tx.type === "debit" ? "-" : "+"}
                  ₦{Number(tx.amount || 0).toLocaleString()}
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}