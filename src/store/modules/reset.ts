import { createSlice } from "@reduxjs/toolkit";

const resetSlice = createSlice({
    name: "reset",
    initialState: false,
    reducers: {
        setReset: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setReset } = resetSlice.actions;
export default resetSlice.reducer;

