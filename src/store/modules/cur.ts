import { createSlice } from "@reduxjs/toolkit";

const curSlice = createSlice({
    name: "cur",
    initialState: null,
    reducers: {
        setCur: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setCur } = curSlice.actions;
export default curSlice.reducer;

