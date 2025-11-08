import { createSlice } from "@reduxjs/toolkit";

const pauseSlice = createSlice({
    name: "pause",
    initialState: 0,
    reducers: {
        setPause: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setPause } = pauseSlice.actions;
export default pauseSlice.reducer;