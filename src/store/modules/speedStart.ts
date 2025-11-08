import { createSlice } from "@reduxjs/toolkit";

const speedStartSlice = createSlice({
    name: "speedStart",
    initialState: 1,
    reducers: {
        setSpeedStart: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setSpeedStart } = speedStartSlice.actions;
export default speedStartSlice.reducer;

