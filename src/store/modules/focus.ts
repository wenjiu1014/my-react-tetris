import { createSlice } from "@reduxjs/toolkit";

const focusSlice = createSlice({
    name: "focus",
    initialState: true,
    reducers: {
        setFocus: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setFocus } = focusSlice.actions;
export default focusSlice.reducer;

