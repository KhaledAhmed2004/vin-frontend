"use client";

import { AuthWatcher } from "@/components/authWatcher";
import ProgressBar from "@/components/utils/loader/ProgressBar";
import NavigationCleanup from "@/components/utils/NavigationCleanup";
import { store, persistor } from "@/redux/store"; // <-- import persistor
import React, { FC, useState, useEffect } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react"; // <-- import PersistGate
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SkeletonLoader from "@/components/ui/skeletonLoader";

interface IChildren {
  children: React.ReactNode;
}

const ReduxProvider: FC<IChildren> = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const checkHydration = () => {
      // Delay for hydration check
      setTimeout(() => setIsHydrated(true), 500); // Adjust the delay as needed
    };

    checkHydration();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {/* Only show the skeleton loader until hydration is complete */}
        {!isHydrated ? (
          <SkeletonLoader />
        ) : (
          <>
            <AuthWatcher />
            <NavigationCleanup />
            <ProgressBar />
            {children}
            <ToastContainer />
          </>
        )}
      </PersistGate>
    </Provider>
  );
};

export default ReduxProvider;
