// "use client"

// import { setCategory } from "@/features/category/categoriesSlice";
// import { setProducts } from "@/features/products/productsSlice";
// import { useDispatch } from "react-redux";
// const dispatch = useDispatch();


// export const fetchCategories = async () => {
//   const res = await fetch("https://api.escuelajs.co/api/v1/categories");
//   const data = await res.json();
//   dispatch(setCategory(data));
//   try {
//   } catch (error) {
//     console.error(error);
//   }
// };

// export const fetchProducts = async () => {
//   const res = await fetch("https://api.escuelajs.co/api/v1/products");
//   const data = await res.json();
//   dispatch(setProducts(data));
//   try {
//   } catch (error) {
//     console.error(error);
//   }
// };