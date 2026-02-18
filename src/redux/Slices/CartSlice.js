import { createSlice } from "@reduxjs/toolkit";

// Load cart from localStorage
const initialState = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

export const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {

    // ➕ ADD / INCREASE QUANTITY
    add: (state, action) => {
      const index = state.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index >= 0) {
        state[index].quantity += 1;
      } else {
        state.push({ 
 id: action.payload.id,
      title: action.payload.title,
      price: action.payload.price,
      thumbnail: action.payload.thumbnail, // YAHI ADD KIYA
      quantity: 1,        });
      }

      localStorage.setItem("cart", JSON.stringify(state));
    },

    // ➖ DECREASE QUANTITY (remove 1)
    remove: (state, action) => {
      const index = state.findIndex(
        (item) => item.id === action.payload
      );

      if (index >= 0) {
        if (state[index].quantity > 1) {
          state[index].quantity -= 1;
        } else {
          state.splice(index, 1);
        }
      }

      localStorage.setItem("cart", JSON.stringify(state));
    },

    //  DELETE ITEM COMPLETELY
    deleteItem: (state, action) => {
      const newState = state.filter(
        (item) => item.id !== action.payload
      );

      localStorage.setItem("cart", JSON.stringify(newState));
      return newState;
    },

    //  CLEAR CART
    clearCart: () => {
      localStorage.removeItem("cart");
      return [];
    },
  },
});

export const { add, remove, deleteItem, clearCart } = CartSlice.actions;
export default CartSlice.reducer;
