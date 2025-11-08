import { createSlice } from "@reduxjs/toolkit";

const clearLinesSlice = createSlice({
    name: "clearLines",
    initialState: 0,
    reducers: {
        setClearLines: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setClearLines } = clearLinesSlice.actions;
export default clearLinesSlice.reducer;

