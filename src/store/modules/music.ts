import { createSlice } from "@reduxjs/toolkit";

const musicSlice = createSlice({
    name: "music",
    initialState: false,
    reducers: {
        setMusic: (_state, action) => {
            return action.payload;
        }
    }
})

export const { setMusic } = musicSlice.actions;
export default musicSlice.reducer;

