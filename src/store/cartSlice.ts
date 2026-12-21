import { createSlice } from "@reduxjs/toolkit";
import type { ProductKeys } from "../utils/types";

interface CartState {
    shortlistedItems: ProductKeys[]
}

const initialState: CartState = {
    shortlistedItems: []
}

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState,
    reducers: {
        addItem: (state, action) => {
            const checkItem = state.shortlistedItems.find(i => i.id === action.payload.id)
            if (checkItem) {
                checkItem.quantity += 1
            }
            else {
                state.shortlistedItems.push({ ...action.payload, quantity: 1 })
            }
        },
        decrementItem: (state, action) => {
            const findItem = state.shortlistedItems.find(i => i.id === action.payload)
            if (findItem) {
                if (findItem.quantity > 1) findItem.quantity -= 1
                else state.shortlistedItems = state.shortlistedItems.filter(i => i.id !== action.payload)
            }
        },
        incrementItem: (state, action) => {
            // id
            const findItem = state.shortlistedItems.find(i => i.id === action.payload)
            if (findItem) {
                findItem.quantity += 1
            }
        },
        removeItem: (state, action) => {
            state.shortlistedItems = state.shortlistedItems.filter(sli => sli.id !== action.payload)
        }
    }
})

export const { addItem, incrementItem, decrementItem, removeItem } = cartSlice.actions
export default cartSlice.reducer