
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "@/features/products/productsSlice";
import categorieReducer from "@/features/category/categoriesSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
    categorie: categorieReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;