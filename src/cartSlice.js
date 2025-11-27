import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {},
  },
  reducers: {
    addToCart: (state, action) => {
      const id = action.payload.id;
      if (!state.items[id]) {
        state.items[id] = { ...action.payload, quantity: 1 };
      }
    },
    increase: (state, action) => {
      const id = action.payload;
      state.items[id].quantity++;
    },
    decrease: (state, action) => {
      const id = action.payload;
      if (state.items[id].quantity > 1) state.items[id].quantity--;
    },
    removeItem: (state, action) => {
      delete state.items[action.payload];
    },
  },
});

export const { addToCart, increase, decrease, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
