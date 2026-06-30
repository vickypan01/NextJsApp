import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userDetails: {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
  } | null;
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  userDetails: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthTokens: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.userDetails = null; // Reset user details when tokens are set
    },
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.userDetails = null;
    },
  },
});

export const { setAuthTokens, logout } = authSlice.actions;
export default authSlice.reducer;
