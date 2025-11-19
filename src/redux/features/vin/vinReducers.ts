import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getFreeVinDetails = createAsyncThunk<any, any, any>(
    "freevin/vindetails",
    async (vinId, { rejectWithValue }) => {
        try {
            const { data } = await axios.post("/api2/freevin", {
                vin: vinId,
            });

            // console.log(data);
            return data;
        } catch (error: any) {
            return rejectWithValue(
                error.response.data ||
                    error.message ||
                    "Not able to Get the data"
            );
        }
    }
);
