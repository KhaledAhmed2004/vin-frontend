import { createSlice } from "@reduxjs/toolkit";
import { addVinNumber } from "./authSliceReducer";
import { googleLoginThunk, loginThunk, logoutThunk, registerThunk } from "./authThunk";

interface UserState {
    uid: string;
    email: string;
    name: string;
    photoURL: string;
}

const initialState = {
    user: null as UserState | null,
    isAuthenticated: false,
    loading: false,
    error: null as string | null,
    token: null as string | null,
    car_details: {
        id: 44444,
        name: "Report 2",
        carMakeDate: "2014-05-01",
        reportDate: "2014-05-01 11:89",
        vinNumber: "12345678901234567",
        carModel: "Model X",
        reportStatus: "Pending",

        carDetails: {
            make: "Honda",
            model: "Accord",
            year: 2010,
            color: "Silver",
        },
        carSpecifications: {
            engine: "2.4L I4",
            transmission: "Automatic",
            fuelType: "Gasoline",
            mileage: "120,000 miles",
            bodyStyle: "Sedan",
        },
        carHistoryAndAccidents: [
            {
                accidentType: "Rear-end collision",
                date: "2015-06-15",
                occurred: true,
            },
            {
                accidentType: "Side impact",
                date: "2018-09-23",
                occurred: true,
            },
            {
                accidentType: "Front-end collision",
                date: "2017-04-12",
                occurred: false,
            },
            {
                accidentType: "Rollover",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Hit a parked car",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Animal collision",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Pedestrian impact",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Multiple vehicle collision",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Sideswipe",
                date: "",
                occurred: false,
            },
            {
                accidentType: "Rear-end collision",
                date: "2021-03-10",
                occurred: true,
            },
        ],
        maintenanceReports: [
            {
                serviceType: "Oil change",
                date: "2014-05-10",
                performed: true,
            },
            {
                serviceType: "Tire rotation",
                date: "2014-05-10",
                performed: true,
            },
            {
                serviceType: "Brake pad replacement",
                date: "2017-08-19",
                performed: true,
            },
            {
                serviceType: "Battery replacement",
                date: "2020-11-05",
                performed: true,
            },
            {
                serviceType: "Transmission fluid change",
                date: "",
                performed: false,
            },
            {
                serviceType: "Coolant flush",
                date: "",
                performed: false,
            },
            {
                serviceType: "Air filter replacement",
                date: "",
                performed: false,
            },
            {
                serviceType: "Spark plug replacement",
                date: "",
                performed: false,
            },
            {
                serviceType: "Timing belt replacement",
                date: "",
                performed: false,
            },
            {
                serviceType: "Wheel alignment",
                date: "",
                performed: false,
            },
        ],
    },
    // VIN related stuff...
    vinData: null as any,
    vinLoading: false,
    vinMessage: null as any,
    vinError: null as any,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthenticated: (state, action) => {
            state.isAuthenticated = action.payload;
        },
        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.token = action.payload.token;
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.token = null;
        },
        resetError: (state) => {
            state.error = null;
        },
        resetVinMessage: (state) => {
            state.vinMessage = null;
        },
        resetVinError: (state) => {
            state.vinError = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.user = {
                    uid: action.payload.uid,
                    email: action.payload.email!,
                    name: action.payload.displayName!,
                    photoURL: action.payload.photoURL!,
                };
                state.isAuthenticated = true;
            })
            .addCase(registerThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Register failed.";
            })

            .addCase(loginThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.user = {
                    uid: action.payload.uid,
                    email: action.payload.email!,
                    name: action.payload.displayName!,
                    photoURL: action.payload.photoURL!,
                };
                state.isAuthenticated = true;
            })
            .addCase(loginThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Login failed.";
            })

            .addCase(googleLoginThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(googleLoginThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.user = {
                    uid: action.payload.uid,
                    email: action.payload.email!,
                    name: action.payload.displayName!,
                    photoURL: action.payload.photoURL!,
                };
                state.isAuthenticated = true;
            })
            .addCase(googleLoginThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Google login failed.";
            })

            .addCase(logoutThunk.fulfilled, (state) => {
                state.user = null;
                state.isAuthenticated = false;
            });

        // Your VIN stuff remains untouched:
        builder.addCase(addVinNumber.pending, (state) => {
            state.vinLoading = true;
        });
        builder.addCase(addVinNumber.fulfilled, (state, action) => {
            state.vinLoading = false;
            state.vinData = action.payload;
            state.vinMessage = action.payload;
        });
        builder.addCase(addVinNumber.rejected, (state, action) => {
            state.vinLoading = false;
            state.vinError = action.payload;
        });
    },
});

export const { setAuthenticated, setUser, logout, resetVinError, resetVinMessage } = authSlice.actions;
export default authSlice.reducer;
