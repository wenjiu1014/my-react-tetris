import { createSlice } from "@reduxjs/toolkit";

const lockSlice = createSlice({
    name: "lock",
    initialState: false,
    reducers: {
        setLock: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setLock } = lockSlice.actions;
export default lockSlice.reducer;

