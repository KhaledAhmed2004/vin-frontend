import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage
import { combineReducers } from "redux";

import authSliceReducer from "./features/auth/authSlice";
import vinSliceReducer from "./features/vin/vinSlice";

const rootReducer = combineReducers({
  auth: authSliceReducer,
  vin: vinSliceReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "vin"], // persist both auth and vin slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // needed for redux-persist
    }),
});

export const persistor = persistStore(store);

// Infer the RootState and AppDispatch types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
