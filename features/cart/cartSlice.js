import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'cart',
  initialState: { items: [] }, // {id,title,price,image,qty}
  reducers: {
    addToCartLocal(state, { payload }) {
      const item = state.items.find((i) => i.id === payload.id);
      if (item) item.qty += 1;
      else state.items.push({ ...payload, qty: 1 });
    },
    removeFromCart(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clearCart(state) { state.items = []; },
    setQty(state, { payload: { id, qty } }) {
      const it = state.items.find((i) => i.id === id);
      if (it) it.qty = qty;
    },
  },
});

export const { addToCartLocal, removeFromCart, clearCart, setQty } = slice.actions;
export default slice.reducer;
