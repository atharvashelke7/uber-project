import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  loading: false,
  error: null,
  signup: null,
  login: null,
  captain: null,
  isAuthenticated: false,
};

const captainSlice = createSlice({
  name: "captain",
  initialState,
  reducers: {
    // Set signup response
    setCaptain: (state, action) => {
      state.captain = action.payload;
    },
    setSignupState: (state, action) => {
      state.signup = action.payload;
    },

    // Set login state and user
    setLoginState: (state, action) => {
      state.login = action.payload;
      state.user = action.payload?.captain || null; // assuming the API returns `captain`
      state.isAuthenticated = true;
      state.error = null;
    },

    // Handle logout/reset
    setLogoutState: (state) => {
      state.user = null;
      state.login = null;
      state.signup = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
    },

    // Optional: Handle errors
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Optional: Handle loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setSignupState,
  setLoginState,
  setLogoutState,
  setCaptain,
  setError,
  setLoading,
} = captainSlice.actions;

export default captainSlice.reducer;
