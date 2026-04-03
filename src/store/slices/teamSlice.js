import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchTeam = createAsyncThunk("team/fetchteam", async () => {
    const res = await axios.get("https://randomuser.me/api/?results=6")
    return res.data.results
})

const teamSlice = createSlice({
    name: "team",
    initialState: {
        members: [],
        loading: false,
        error: null,
    },
    extraReducers:(builder) =>{
        builder
        .addCase(fetchTeam.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTeam.fulfilled, (state, action) => {
        state.loading = false;
        state.members = action.payload;
      })
      .addCase(fetchTeam.rejected, (state) => {
        state.loading = false;
        state.error = "Xatolik yuz berdi";
      });
    }
})
export default teamSlice.reducer