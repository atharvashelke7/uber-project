import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice";
import captainReducer from "./captain/captainSlice";
import socketReducer from "./socket/socketSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    captain: captainReducer,
    socket: socketReducer,
  },
});
