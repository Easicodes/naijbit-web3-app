import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  User,
} from "firebase/auth";

import { auth } from "./firebase";

// 🔐 Google Provider (must exist here OR in firebase.ts)
const googleProvider = new GoogleAuthProvider();

/**
 * EMAIL LOGIN
 */
export const loginWithEmail = async (
  email: string,
  password: string
) => {
  return signInWithEmailAndPassword(auth, email, password);
};

/**
 * EMAIL SIGNUP
 */
export const signupWithEmail = async (
  email: string,
  password: string
) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

/**
 * GOOGLE LOGIN (POPUP)
 */
export const loginWithGoogle = async () => {
  return signInWithPopup(auth, googleProvider);
};

/**
 * LOGOUT
 */
export const logoutUser = async () => {
  return signOut(auth);
};

/**
 * GET CURRENT USER
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};