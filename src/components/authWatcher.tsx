"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "@/services/authService";
import { setUser, logout } from "@/redux/features/auth/authSlice";
import { setEmailForEnquiry } from "@/redux/features/vin/vinSlice";

export function AuthWatcher() {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = getCurrentUser(async (user) => {
      if (user) {
        // Set the email for enquiry right away if we have a user
        if (user.email) {
          dispatch(setEmailForEnquiry(user.email));
        }
        
        const token = await user.getIdTokenResult();
        const isExpired = Date.now() > new Date(token.expirationTime).getTime();
        if (isExpired) {
          dispatch(logout());
        } else {
          dispatch(
            setUser({
              uid: user.uid,
              email: user.email,
              name: user.displayName,
              photoURL: user.photoURL,
              token: token.token,
            })
          );

          setTimeout(() => {
            dispatch(logout());
          }, 30 * 60 * 1000); // 30 mins
        }
      } else {
        dispatch(logout());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return null;
}