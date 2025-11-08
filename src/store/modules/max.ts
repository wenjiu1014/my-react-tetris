import { createSlice } from "@reduxjs/toolkit";

const maxSlice = createSlice({
    name: "max",
    initialState: 0,
    reducers: {
        setMax: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setMax } = maxSlice.actions;
export default maxSlice.reducer;

