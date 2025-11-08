import { createSlice } from "@reduxjs/toolkit";

const speedRunSlice = createSlice({
    name: "speedRun",
    initialState: 1,
    reducers: {
        setSpeedRun: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setSpeedRun } = speedRunSlice.actions;
export default speedRunSlice.reducer;

