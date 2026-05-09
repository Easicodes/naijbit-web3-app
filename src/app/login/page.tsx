"use client";

import { useState } from "react";
import { useAuth } from "../../store/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    await login(email, password);
    router.push("/dashboard");
  };

  const handleSignup = async () => {
    await signup(email, password);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">

      <div className="bg-[#1E2329] p-6 rounded-xl w-[350px] space-y-4">

        <h1 className="text-xl font-bold">Wallet Login</h1>

        <input
          className="w-full p-2 bg-[#2B3139] rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-2 bg-[#2B3139] rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-yellow-400 text-black p-2 rounded"
        >
          Login
        </button>

        <button
          onClick={handleSignup}
          className="w-full bg-gray-600 p-2 rounded"
        >
          Signup
        </button>

      </div>

    </div>
  );
}