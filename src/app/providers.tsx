"use client";

import { ThemeProvider } from "../store/theme";
import { AuthProvider } from "../store/AuthContext";
import { WalletProvider } from "../store/WalletContext";
import { ToastProvider } from "../components/Toast";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WalletProvider>
          <ToastProvider>{children}</ToastProvider>
        </WalletProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}