import { createSlice } from "@reduxjs/toolkit";

const matrixSlice = createSlice({
    name: "matrix",
    initialState: [],
    reducers: {
        setMatrix: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setMatrix } = matrixSlice.actions;
export default matrixSlice.reducer;

