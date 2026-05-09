"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { auth, db } from "../lib/firebase";
import { doc, onSnapshot, collection, onSnapshot as snap } from "firebase/firestore";

const WalletContext = createContext<any>(null);

export function WalletProvider({ children }: any) {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (!user) {
        setBalance(0);
        setTransactions([]);
        return;
      }

      const walletRef = doc(db, "users", user.uid);
      const txRef = collection(db, "users", user.uid, "transactions");

      const unsubWallet = onSnapshot(walletRef, (snap) => {
        const val = Number(snap.data()?.balance);
        setBalance(isNaN(val) ? 0 : val);
      });

      const unsubTx = snap(txRef, (snap) => {
        setTransactions(
          snap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        );
      });

      return () => {
        unsubWallet();
        unsubTx();
      };
    });

    return () => unsub();
  }, []);

  return (
    <WalletContext.Provider value={{ balance, transactions }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("WalletProvider missing");
  return ctx;
}