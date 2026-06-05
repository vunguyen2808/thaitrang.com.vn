/* eslint-disable import/no-unresolved */
/* eslint-disable no-console */
import { createAction, createSlice } from "@reduxjs/toolkit";
import { t } from "i18next";
import { toast } from "react-toastify";
import {
  loadFromLocalStorage,
  saveToLocalStorage,
} from "src/services/localStorage.service";

const initialState = {
  carts: loadFromLocalStorage(),
};

export const setCarts = createAction("carts/setCarts", (newCarts) => {
  return {
    payload: newCarts,
  };
});

const cartSlice = createSlice({
  name: "carts",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      try {
        const product = action?.payload;
        const existingProduct = state?.carts?.find(
          (item) => item?.id === product?.id
        );

        if (existingProduct) {
          existingProduct.quantity += product?.quantity;
        } else {
          state?.carts?.push({ ...product });
        }
        saveToLocalStorage(state.carts);
      } catch (error) {
        toast.error(t("common.error"));
        console.error("Error in addProduct:", error);
      }
    },
    removeProduct: (state, action) => {
      try {
        const productId = action?.payload;
        state.carts = state?.carts?.filter((item) => item.id !== productId);
        saveToLocalStorage(state.carts);
      } catch (error) {
        console.error("Error in removeProduct:", error);
      }
    },
    updateQuantity: (state, action) => {
      try {
        const { productId, quantity } = action?.payload;
        const product = state?.carts?.find((item) => item?.id === productId);

        if (product) {
          product.quantity = quantity;
        }
        saveToLocalStorage(state.carts);
      } catch (error) {
        console.error("Error in updateQuantity:", error);
      }
    },
    removeAllCart: (state) => {
      try {
        state.carts = [];
        saveToLocalStorage(state.carts);
      } catch (error) {
        console.error("Error in removeAllCart:", error);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(setCarts, (state, action) => {
      try {
        state.carts = action?.payload;
      } catch (error) {
        console.error("Error in setCarts:", error);
      }
    });
  },
});

export const { addProduct, removeProduct, updateQuantity, removeAllCart } =
  cartSlice.actions;

export default cartSlice.reducer;
