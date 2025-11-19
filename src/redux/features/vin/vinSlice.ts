import { createSlice } from "@reduxjs/toolkit";
import { getFreeVinDetails } from "./vinReducers";
import { fetchUserReportsByEmail } from "./vinThunk";

const vinSlice = createSlice({
  name: "vin",
  initialState: {
    vinNumber: "",
    freeVinLoading: false,
    freeVinData: null as any,
    freeVinError: null as any,
    freeVinMessage: null as any,
    emailForEnquiry: "",
    isEmailInput: false,
    userPaidReports: [] as any[],
    userFreeReports: [] as any[],
    userReportsLoading: false,
    userReportsError: null as any,
  },
  reducers: {
    clearFreeVinError: (state) => {
      state.freeVinError = null;
    },
    clearFreeVinMessage: (state) => {
      state.freeVinMessage = null;
    },
    setVinNumber: (state, action) => {
      state.vinNumber = action.payload;
    },
    setEmailForEnquiry: (state, action) => {
      state.emailForEnquiry = action.payload;
    },
    setIsEmailInput: (state, action) => {
      state.isEmailInput = action.payload;
    },
    clearVinNumber: (state) => {
      state.vinNumber = "";
    },
    resetVinState: (state) => {
      state.vinNumber = "";
      state.freeVinData = null;
      state.freeVinError = null;
      state.freeVinMessage = null;
      state.freeVinLoading = false;
    },
    resetEmailState: (state) => {
      state.isEmailInput = false;
      state.emailForEnquiry = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getFreeVinDetails.pending, (state) => {
      state.freeVinLoading = true;
    });

    builder.addCase(getFreeVinDetails.fulfilled, (state, action) => {
      state.freeVinLoading = false;
      state.freeVinData = action.payload?.data ?? null;
      state.freeVinMessage = action.payload?.msg;
    });
    builder.addCase(getFreeVinDetails.rejected, (state, action) => {
      state.freeVinLoading = false;
      state.freeVinError = action.payload;
    });
    builder.addCase(fetchUserReportsByEmail.pending, (state) => {
      state.userReportsLoading = true;
      state.userReportsError = null;
    });
    builder.addCase(fetchUserReportsByEmail.fulfilled, (state, action) => {
      state.userReportsLoading = false;
      state.userPaidReports = action.payload.paidReports;
      state.userFreeReports = action.payload.freeReports;
    });
    builder.addCase(fetchUserReportsByEmail.rejected, (state, action) => {
      state.userReportsLoading = false;
      state.userReportsError = action.payload;
    });
  },
});

export const {
  clearFreeVinError,
  clearFreeVinMessage,
  setEmailForEnquiry,
  setIsEmailInput,
  setVinNumber,
  clearVinNumber,
  resetVinState,
  resetEmailState,
} = vinSlice.actions;
export default vinSlice.reducer;
