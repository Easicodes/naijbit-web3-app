"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  doc,
  collection,
  addDoc,
  updateDoc,
  increment,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "./AuthContext";

type Transaction = {
  id: string;
  type: "credit" | "debit";
  amount: number;
  recipient?: string;
  date: string;
};

type WalletContextType = {
  balance: number;
  transactions: Transaction[];
  deposit: (amount: number) => Promise<void>;
  sendMoney: (
    amount: number,
    recipient: string
  ) => Promise<void>;
};

const WalletContext =
  createContext<WalletContextType | null>(null);

export function WalletProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user } = useAuth();

  const [balance, setBalance] = useState<number>(0);
  const [transactions, setTransactions] = useState<
    Transaction[]
  >([]);

  // Load balance and transactions in real time
  useEffect(() => {
    if (!user?.uid) {
      setBalance(0);
      setTransactions([]);
      return;
    }

    // Listen to user document
    const userRef = doc(db, "users", user.uid);

    const unsubscribeUser = onSnapshot(userRef, (snapshot) => {
      const data = snapshot.data();
      setBalance(
        typeof data?.balance === "number"
          ? data.balance
          : 0
      );
    });

    // Listen to transactions
    const txQuery = query(
      collection(
        db,
        "users",
        user.uid,
        "transactions"
      ),
      orderBy("createdAt", "desc")
    );

    const unsubscribeTx = onSnapshot(txQuery, (snapshot) => {
      const txs = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();

        return {
          id: docSnap.id,
          type:
            data.type === "debit"
              ? "debit"
              : "credit",
          amount:
            typeof data.amount === "number"
              ? data.amount
              : 0,
          recipient:
            data.recipient || "Wallet Transaction",
          date:
            data.date ||
            new Date().toISOString(),
        };
      }) as Transaction[];

      setTransactions(txs);
    });

    return () => {
      unsubscribeUser();
      unsubscribeTx();
    };
  }, [user?.uid]);

  // Add money to wallet
  const deposit = async (amount: number) => {
    if (!user?.uid)
      throw new Error("User not logged in");
    if (!amount || amount <= 0)
      throw new Error("Invalid amount");

    const userRef = doc(db, "users", user.uid);

    await updateDoc(userRef, {
      balance: increment(amount),
    });

    await addDoc(
      collection(
        db,
        "users",
        user.uid,
        "transactions"
      ),
      {
        type: "credit",
        amount,
        recipient: "Wallet Fund",
        date: new Date().toISOString(),
        createdAt: serverTimestamp(),
      }
    );
  };

  // Send money
  const sendMoney = async (
    amount: number,
    recipient: string
  ) => {
    if (!user?.uid)
      throw new Error("User not logged in");
    if (!recipient)
      throw new Error("Recipient is required");
    if (!amount || amount <= 0)
      throw new Error("Invalid amount");
    if (amount > balance)
      throw new Error("Insufficient balance");

    const userRef = doc(db, "users", user.uid);

    await updateDoc(userRef, {
      balance: increment(-amount),
    });

    await addDoc(
      collection(
        db,
        "users",
        user.uid,
        "transactions"
      ),
      {
        type: "debit",
        amount,
        recipient,
        date: new Date().toISOString(),
        createdAt: serverTimestamp(),
      }
    );
  };

  return (
    <WalletContext.Provider
      value={{
        balance,
        transactions,
        deposit,
        sendMoney,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error(
      "useWallet must be used inside WalletProvider"
    );
  }

  return context;
}