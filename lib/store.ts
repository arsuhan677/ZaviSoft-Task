import { configureStore } from "@reduxjs/toolkit";
import categoryReducer from "../features/category/categorySlice";
import productsReducer from "../features/products/productsSlice";

export default configureStore({
  reducer: {
    categories: categoryReducer,
    products: productsReducer,
  },
});