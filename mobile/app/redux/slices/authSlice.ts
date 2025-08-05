// src/store/slices/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { clearUserData } from "@/utils/authStorage";
interface AuthState {
  user: any | null;
  loggedIn: boolean;
  hasOnboarded: boolean;
}

const initialState: AuthState = {
  user: null,
  loggedIn: false,
  hasOnboarded: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<any>) => {
      state.user = action.payload;
      state.loggedIn = true;
    },
    logout: (state) => {
      state.user = null;
      state.loggedIn = false;
      clearUserData();
    },
    setOnboarded: (state, action: PayloadAction<boolean>) => {
      state.hasOnboarded = action.payload;
    },
  },
});

export const { setUser, logout, setOnboarded } = authSlice.actions;
export default authSlice.reducer;
