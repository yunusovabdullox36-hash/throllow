import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./dataSlice";
import teamReducer from "./TeamSlice";

export const store = configureStore({
  reducer: {
    data: dataReducer,
    team: teamReducer,
  },
});