import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export const createTransaction = async (
  userId: string,
  tx: {
    type: "debit" | "credit";
    amount: number;
    recipient?: string;
  }
) => {
  await addDoc(collection(db, "users", userId, "transactions"), {
    ...tx,
    createdAt: serverTimestamp(),
  });
};