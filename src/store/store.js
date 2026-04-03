import { configureStore } from '@reduxjs/toolkit';
import TeamReducer from './slices/teamSlice';

export const store = configureStore({
  reducer: {
    team: TeamReducer,
  },
});
