// src/services/authService.ts

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase"; // Only use auth now (no Firestore)
import { API_BASE_URL } from "@/services/api";

import axios from "axios"; // We'll send user data to your Node.js backend

const provider = new GoogleAuthProvider();

// This will send user data to your own backend to save in MongoDB
const saveUserToBackend = async (userData: {
  uid: string;
  email: string | null;
  name: string | null;
  photoURL: string | null;
}) => {
  try {
    await axios.post(`${API_BASE_URL}/api/auth/register`, userData);
  } catch (error: any) {
    if (error.response && error.response.status === 409) {
      // User already exists, it's okay, proceed silently
      console.warn("User already exists, skipping registration.");
    } else {
      console.error("Failed to save user to backend:", error);
      throw error;
    }
  }
};

// Normal email/password registration
export const registerUser = async (email: string, password: string, name: string, photoURL: string) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  const user = result.user;

  await saveUserToBackend({
    uid: user.uid,
    email: user.email,
    name,
    photoURL,
  });

  return user;
};

// loginUser (edited)
export const loginUser = async (email: string, password: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  const user = result.user;

  // Get Firebase ID token
  const idToken = await user.getIdToken();

  // Send Firebase token to your backend
  await axios.post(
    `${API_BASE_URL}/api/auth/login`,
    { token: idToken },
    { withCredentials: true }
  );

  return user;
};


// Google login
export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  // 1. Save user to backend (optional, depends on your backend flow)
  await saveUserToBackend({
    uid: user.uid,
    email: user.email,
    name: user.displayName,
    photoURL: user.photoURL,
  });

  // 2. Get ID token
  const idToken = await user.getIdToken();

  // 3. Send token to backend for login session
  await axios.post(
    `${API_BASE_URL}/api/auth/login`,
    { token: idToken },
    { withCredentials: true }
  );

  return user;
};


export const logoutUser = async () => {
  await signOut(auth);

  // Call backend to clear cookie
  await axios.post(
    `${API_BASE_URL}/api/auth/logout`,
    {},
    { withCredentials: true }
  );
};

export const getCurrentUser = (callback: (user: any) => void) => {
  return onAuthStateChanged(auth, callback);
};
