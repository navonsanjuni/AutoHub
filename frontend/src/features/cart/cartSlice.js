import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addToCart: (s, { payload }) => {
      const ex = s.items.find((i) => i.car._id === payload.car._id);
      if (ex) ex.quantity += payload.quantity || 1;
      else s.items.push({ car: payload.car, quantity: payload.quantity || 1 });
    },
    removeFromCart: (s, { payload }) => {
      s.items = s.items.filter((i) => i.car._id !== payload);
    },
    clearCart: (s) => {
      s.items = [];
    },
  },
});
export const { addToCart, removeFromCart, clearCart } = slice.actions;
export default slice.reducer;
