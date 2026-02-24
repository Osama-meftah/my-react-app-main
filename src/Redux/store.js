import { configureStore } from "@reduxjs/toolkit";
import cardSlice from "./cardSlice";
import loveSlice from "./loveSlice";
export const store = configureStore({
    reducer:{
        card:cardSlice,
        love:loveSlice
    },
})