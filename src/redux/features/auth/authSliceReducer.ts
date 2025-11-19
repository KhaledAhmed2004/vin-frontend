import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface VinResponse {
    data: any; // Define the actual response structure
}

interface VinError {
    data?: { message?: string };
    message?: string;
}

// Define the type for the parameter that the thunk expects
interface AddVinNumberPayload {
    vinNumber: string;
}

export const addVinNumber = createAsyncThunk<
    any,
    any,
    {
        rejectValue: any;
    }
>("addVinNumber", async (vinNumber, { rejectWithValue }) => {

    try {
        const { data } = await axios.post(`/api2/freevin`, {
            vin: vinNumber,
        });


        if (data.error) {
            return rejectWithValue(data.error);
        }
        
        return data;
    } catch (error: any) {
        return rejectWithValue(
            error?.data?.message || error.message || "Failed To Process"
        );
    }
});
