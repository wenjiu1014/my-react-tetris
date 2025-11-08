import { createSlice } from "@reduxjs/toolkit";

const pointsSlice = createSlice({
    name: "points",
    initialState: 0,
    reducers: {
        setPoints: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setPoints } = pointsSlice.actions;
export default pointsSlice.reducer;

