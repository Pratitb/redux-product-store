import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './cartSlice'

// GET ITEMS FROM LOCAL STORAGE
const savedItems = localStorage.getItem('cart')
const preLoadCart = savedItems ?
    {
        cart: {
            shortlistedItems: JSON.parse(savedItems)
        }
    } : undefined

// STORE
export const cartStore = configureStore({
    reducer: {
        cart: cartReducer
    },
    preloadedState: preLoadCart
})

// In short: configureStore creates the store, registers your reducer, and
// optionally restores your previously saved cart.

cartStore.subscribe(() => {
    const cartItems = cartStore.getState().cart.shortlistedItems
    localStorage.setItem('cart', JSON.stringify(cartItems))
})

// subscribe listens for redux store updates
// getState gets the latest cart

export type RootState = ReturnType<typeof cartStore.getState>