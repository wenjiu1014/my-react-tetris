import { createSlice } from "@reduxjs/toolkit";

const startLinesSlice = createSlice({
    name: "startLines",
    initialState: 0,
    reducers: {
        setStartLines: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setStartLines } = startLinesSlice.actions;
export default startLinesSlice.reducer;

