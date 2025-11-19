// src/redux/features/auth/authThunks.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser, loginUser, loginWithGoogle, logoutUser } from "@/services/authService";
import { User } from "firebase/auth";

// Register user
export const registerThunk = createAsyncThunk<User, { email: string; password: string; name: string; photoURL: string }, { rejectValue: string }>(
    "auth/register",
    async ({ email, password, name, photoURL }, { rejectWithValue }) => {
        try {
            const user = await registerUser(email, password, name, photoURL);
            return user;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Login user
export const loginThunk = createAsyncThunk<User, { email: string; password: string }, { rejectValue: string }>(
    "auth/login",
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const user = await loginUser(email, password);
            return user;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Google login
export const googleLoginThunk = createAsyncThunk<User, void, { rejectValue: string }>(
    "auth/googleLogin",
    async (_, { rejectWithValue }) => {
        try {
            const user = await loginWithGoogle();
            return user;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

// Logout user
export const logoutThunk = createAsyncThunk<void, void, { rejectValue: string }>(
    "auth/logout",
    async (_, { rejectWithValue }) => {
        try {
            await logoutUser();
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);
