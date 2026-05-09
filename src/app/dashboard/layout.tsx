"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  Send,
  History,
  Settings,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Wallet", href: "/wallet", icon: Wallet },
    { name: "Fund", href: "/fund-wallet", icon: CreditCard },
    { name: "Send", href: "/send", icon: Send },
    { name: "Transactions", href: "/transactions", icon: History },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#0B0E11] text-white">

      {/* SIDEBAR (NAVBAR) */}
      <aside className="w-72 fixed h-screen bg-[#161a22] border-r border-white/10">

        <div className="p-6 border-b border-white/10">
          <h1 className="text-yellow-400 text-2xl font-bold">
            NaijBit
          </h1>
        </div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                  active
                    ? "bg-yellow-400 text-black"
                    : "hover:bg-white/5 text-gray-300"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* CONTENT AREA */}
      <main className="ml-72 flex-1 p-6">
        {children}
      </main>

    </div>
  );
}