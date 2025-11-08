import { createSlice } from "@reduxjs/toolkit";

const nextSlice = createSlice({
    name: "next",
    initialState: "",
    reducers: {
        setNext: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setNext } = nextSlice.actions;
export default nextSlice.reducer;

