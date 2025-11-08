import { createSlice } from "@reduxjs/toolkit";

const dropSlice = createSlice({
    name: "drop",
    initialState: false,
    reducers: {
        setDrop: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setDrop } = dropSlice.actions;
export default dropSlice.reducer;

