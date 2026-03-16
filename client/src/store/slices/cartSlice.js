import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem("cart")) || [],
    totalQuantity: 0,
    isCartOpen: false,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        toggleCart: (state) => {
            state.isCartOpen = !state.isCartOpen;
        },
        addToCart: (state, action) => {
            const newItem = action.payload;
            const existingItem = state.items.find((item) => item.title === newItem.title);

            if (!existingItem) {
                state.items.push({ ...newItem, quantity: 1 });
            } else {
                existingItem.quantity++;
            }
            state.isCartOpen = true;
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        updateQuantity: (state, action) => {
            const { title, amount } = action.payload;
            const item = state.items.find((i) => i.title === title);
            if (item) {
                item.quantity += amount;
                if (item.quantity <= 0) {
                    state.items = state.items.filter((i) => i.title !== title);
                }
            }
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter((item) => item.title !== action.payload);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        clearCart: (state) => {
            state.items = [];
            localStorage.removeItem("cart");
        },
    },
});

export const { addToCart, removeFromCart, clearCart, toggleCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
