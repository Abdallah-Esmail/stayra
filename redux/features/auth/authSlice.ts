import { createSlice } from "@reduxjs/toolkit";
import { AuthResponse } from "./authTypes";
interface AuthState {
  isAuth: boolean;
}
const initialState: AuthState = {
  isAuth: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: {
      reducer: (state) => {
        state.isAuth = true;
      },

      prepare: (response: AuthResponse) => ({
        payload: response,
      }),
    },
    setAuth: (state, action) => {
      state.isAuth = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setCredentials, setAuth } = authSlice.actions;

export default authSlice.reducer;
