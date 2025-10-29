import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cardItems: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCard: (state, actions) => {
      state.cardItems.push(actions.payload);
    },

    delCard: (state, actions) => {
      // state.cardItems.filter((val) => val.id != actions.payload);
      state.cardItems = state.cardItems.filter(
        (val) => val.id !== actions.payload
      );
    },
  },
});

export const { addCard, delCard } = cartSlice.actions;
export default cartSlice.reducer;
