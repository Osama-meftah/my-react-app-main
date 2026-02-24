import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loveProducts:[],
    quantity:0
}


export const loveSlice = createSlice({
    name:'love',
    initialState,
    reducers: {
        addToLove:(state,action)=> {
            
                state.loveProducts = [...state.loveProducts , action.payload];
                state.quantity += 1;
               
        },
        deleteLove:(state,action) => {
            state.loveProducts = state.loveProducts.filter(e => e.id !== action.payload);
            state.quantity -= 1;
        },
        deleteAllLove:(state)=> {
            state.loveProducts = []
        }
    }
})

export const {addToLove,deleteLove,deleteAllLove} = loveSlice.actions;
export default loveSlice.reducer