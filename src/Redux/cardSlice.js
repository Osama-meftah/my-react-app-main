import { createSlice } from "@reduxjs/toolkit";

let products=[]
const initialState = {
    products,
    quantity:0,
    totalPrice:0
}

export const cardSlice = createSlice({
    name:'card',
    initialState,
    reducers:{
        addToCard:(state,action)=> {
            const isInCard = state.products.find(product =>(
                product.id == action.payload.id
            ))
            if(!isInCard){
                state.products = [...state.products,action.payload];
                state.quantity += 1;
                state.totalPrice += action.payload.price;
            }

               
            else {
                state.products = state.products.map( prod =>(
                    prod.id === action.payload.id ? {...prod,quantity: state.quantity +1, price:action.payload.price}:
                    prod
                ) )
            }
                
        },

        deleteFromCard:(state,action)=>{
            let product = state.products.find(e =>e.id == action.payload)
            state.products = state.products.filter(e => e.id !== action.payload );
            state.quantity -= 1;
            state.totalPrice -= product.price;
        },
        increamentProduct: (state,action)=>{
            state.quantity += 1;
            state.totalPrice += action.payload.price;
        },
        decreamentProduct:(state,action)=> {
            state.quantity -= 1;
            state.totalPrice -= action.payload.price;
        }
    }
})

export const {addToCard,deleteFromCard,increamentProduct,decreamentProduct} = cardSlice.actions
export default cardSlice.reducer