import { createSlice } from "@reduxjs/toolkit";

const keyboardSlice = createSlice({
    name: "keyboard",
    initialState: {},
    reducers: {
        setKeyboard: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setKeyboard } = keyboardSlice.actions;
export default keyboardSlice.reducer;

