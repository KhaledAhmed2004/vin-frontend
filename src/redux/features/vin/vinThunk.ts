// vinThunk.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_BASE_URL } from "@/services/api";
export const fetchUserReportsByEmail = createAsyncThunk(
  'vin/fetchUserReportsByEmail',
  async (email: string, thunkAPI) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/reports/${email}`, {
        withCredentials: true,
      });
      return res.data.data; // { freeReports: [], paidReports: [] }
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to fetch reports");
    }
  }
);
