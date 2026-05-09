import "./globals.css";
import { AuthProvider } from "../store/AuthContext";
import { WalletProvider } from "../store/WalletContext";
import { ToastProvider } from "../components/Toast";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <AuthProvider>
          <WalletProvider>
            <ToastProvider>
              {children}
            </ToastProvider>
          </WalletProvider>
        </AuthProvider>

      </body>
    </html>
  );
}