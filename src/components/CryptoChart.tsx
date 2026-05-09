"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { time: "1", price: 62000 },
  { time: "2", price: 62800 },
  { time: "3", price: 64000 },
  { time: "4", price: 63500 },
  { time: "5", price: 65000 },
  { time: "6", price: 64800 },
  { time: "7", price: 66000 },
];

export default function CryptoChart() {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl mt-6">

      <h2 className="text-2xl font-bold mb-4">
        BTC Market Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>

          <XAxis dataKey="time" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#22c55e"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}