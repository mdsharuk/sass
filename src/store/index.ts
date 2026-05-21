import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth.slice";
import navReducer from "./nav.slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    nav: navReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
