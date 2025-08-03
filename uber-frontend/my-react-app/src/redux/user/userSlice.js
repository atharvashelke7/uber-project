import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  loading: false,
  error: null,
  signup: null,
  isAuthenticated: false,
  login: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setSignupState: (state, action) => {
      state.signup = action.payload;
    },
    setLoginState: (state, action) => {
      state.login = action.payload;
      state.user = action.payload?.user || null;
      state.isAuthenticated = true;
    },
    setLogoutState: (state, action) => {
      state.user = null;
      state.login = null;
      state.signup = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },
  },
});

export const { setSignupState, setLoginState, setLogoutState } =
  userSlice.actions;
export default userSlice.reducer;
