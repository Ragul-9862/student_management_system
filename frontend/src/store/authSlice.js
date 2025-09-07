import { createSlice } from "@reduxjs/toolkit";

const initialState = { token: null, user: null };

const auth = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout(state) {
      state.token = null;
      state.user = null;
    }
  }
});

export const { setAuth, logout } = auth.actions;
export default auth.reducer;
