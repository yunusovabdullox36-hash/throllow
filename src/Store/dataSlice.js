import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },
    fetchError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchError } = dataSlice.actions;

export const fetchData = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const res = await fetch("http://localhost:3001/testimonials");
    const data = await res.json();
    dispatch(fetchSuccess(data));
  } catch (err) {
    dispatch(fetchError(err.message));
  }
};

export default dataSlice.reducer;