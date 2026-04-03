import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  team: [],
  loading: false,
  error: null,
};

const teamSlice = createSlice({
  name: "team",
  initialState,
  reducers: {
    fetchTeamStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTeamSuccess: (state, action) => {
      state.loading = false;
      state.team = action.payload;
    },
    fetchTeamError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchTeamStart,
  fetchTeamSuccess,
  fetchTeamError,
} = teamSlice.actions;

export const fetchTeam = () => async (dispatch) => {
  dispatch(fetchTeamStart());
  try {
    const res = await fetch("http://localhost:3001/team"); // свой endpoint
    const data = await res.json();
    dispatch(fetchTeamSuccess(data));
  } catch (err) {
    dispatch(fetchTeamError(err.message));
  }
};

export default teamSlice.reducer;