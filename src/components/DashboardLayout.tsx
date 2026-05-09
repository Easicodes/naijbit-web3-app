"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../store/AuthContext";
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  Send,
  History,
  Settings,
  LogOut,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Wallet", href: "/wallet", icon: Wallet },
    { name: "Fund Wallet", href: "/fund-wallet", icon: CreditCard },
    { name: "Send", href: "/send", icon: Send },
    { name: "Transactions", href: "/transactions", icon: History },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const pageTitle =
    pathname === "/dashboard"
      ? "Dashboard"
      : pathname
          .replace("/", "")
          .replace(/-/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="min-h-screen bg-[#0B0E11] text-white flex">

      {/* SIDEBAR */}
      <aside className="w-72 h-screen bg-[#1E2329] border-r border-white/10 flex flex-col">

        <div className="px-6 py-6 border-b border-white/10">
          <h1 className="text-2xl font-bold text-yellow-400">
            NaijBit
          </h1>
          <p className="text-xs text-gray-400">
            Crypto Wallet Platform
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  active
                    ? "bg-yellow-400 text-black font-semibold"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="bg-[#2B3139] rounded-xl p-3 mb-3">
            <p className="text-sm font-medium truncate">
              {user?.email || "Guest"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 text-red-400"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="bg-[#0B0E11] border-b border-white/10 px-6 py-5">
          <h2 className="text-xl font-semibold">{pageTitle}</h2>
        </header>

        {/* CONTENT */}
        <main className="p-6 bg-[#0B0E11] min-h-screen">
          {children}
        </main>

      </div>
    </div>
  );
}