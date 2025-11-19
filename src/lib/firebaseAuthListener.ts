// src/lib/firebaseAuthListener.ts
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { store } from "@/redux/store";
import { setAuthenticated } from "@/redux/features/auth/authSlice";

export const listenToAuthChanges = () => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      store.dispatch(setAuthenticated(true));
    } else {
      store.dispatch(setAuthenticated(false));
    }
  });
};
