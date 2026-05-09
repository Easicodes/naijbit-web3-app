import { auth, db } from "../lib/firebase";
import {
  doc,
  updateDoc,
  increment,
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

function user() {
  const u = auth.currentUser;
  if (!u) throw new Error("Not authenticated");
  return u;
}

function safe(amount: any) {
  const n = Number(amount);
  return isNaN(n) ? 0 : n;
}

/* DEPOSIT */
export async function deposit(amount: number) {
  const u = user();
  const value = safe(amount);

  const walletRef = doc(db, "users", u.uid);
  const txRef = collection(db, "users", u.uid, "transactions");

  await updateDoc(walletRef, {
    balance: increment(value),
  });

  await addDoc(txRef, {
    type: "credit",
    amount: value,
    recipient: "Deposit",
    date: new Date().toISOString(),
    createdAt: serverTimestamp(),
  });
}

/* SEND */
export async function sendMoney(amount: number, recipient: string) {
  const u = user();
  const value = safe(amount);

  const walletRef = doc(db, "users", u.uid);
  const txRef = collection(db, "users", u.uid, "transactions");

  await updateDoc(walletRef, {
    balance: increment(-value),
  });

  await addDoc(txRef, {
    type: "debit",
    amount: value,
    recipient,
    date: new Date().toISOString(),
    createdAt: serverTimestamp(),
  });
}