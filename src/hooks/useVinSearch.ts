import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { RootState } from "@/redux/store";
import {
  setVinNumber,
  clearVinNumber,
  resetVinState,
} from "@/redux/features/vin/vinSlice";

export const useVinSearch = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const locale = useLocale();

  const { vinNumber, isEmailInput } = useSelector(
    (state: RootState) => state.vin
  );

  const updateVinNumber = (value: string) => {
    dispatch(setVinNumber(value));
  };

  const clearVin = () => {
    dispatch(clearVinNumber());
  };

  const resetState = () => {
    dispatch(resetVinState());
  };

  const performSearch = (showModalCallback?: () => void) => {
    if (!isEmailInput) {
      showModalCallback?.();
      return;
    }

    if (vinNumber.trim()) {
      const currentVin = vinNumber.trim();
      // Clear the VIN input immediately after starting navigation
      dispatch(clearVinNumber());
      router.push(`/${locale}/freevin/${currentVin}`);
    }
  };

  return {
    vinNumber,
    isEmailInput,
    updateVinNumber,
    clearVin,
    resetState,
    performSearch,
  };
};
