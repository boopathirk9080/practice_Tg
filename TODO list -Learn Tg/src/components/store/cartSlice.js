import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        addItem(state, action) {
            console.log(action);
            state.push(action.payload)
        },
        removeItem(state, action) {
            // const itemid=action.payload
            //[1,2,3,4,5]=>2!==1
            const newProduct = state.filter(cartProduct => cartProduct.id !== action.payload)
            return newProduct

        }
    }

})
export default cartSlice.reducer
export const { addItem, removeItem } = cartSlice.actions