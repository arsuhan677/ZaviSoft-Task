// "use client";

// import { setCategory } from "@/features/category/categorySlice";
// import { setProducts } from "@/features/products/productsSlice";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";

// export default function Navbar() {
//   const dispatch = useDispatch();

//   const fetchCategories = async () => {
//     const res = await fetch("https://api.escuelajs.co/api/v1/categories");
//     const data = await res.json();
//     dispatch(setCategory(data));
//     try {
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const fetchProducts = async () => {
//     const res = await fetch("https://api.escuelajs.co/api/v1/products");
//     const data = await res.json();
//     dispatch(setProducts(data));
//     try {
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const categories = useSelector(
//     (state: { categories: [] }) => state.categories,
//   );

//   const products = useSelector((state: { products: [] }) => state.products);

//   console.log("categories :>> ", categories);
//   console.log("products :>> ", products);

//   useEffect(() => {
//     fetchCategories();
//     fetchProducts();
//   }, []);
//   return <div>Hello Navbar</div>;
// }

import Image from "next/image";
import Link from "next/link";

// import logo from "@/src/assets/Logo.png";
// import serach from "@/src/assets/serarch.png";
// import user from "@/src/assets/Vector.png";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";


export default function Navbar() {
  return (
    <div className="container mx-auto bg-white flex justify-between items-center mt-8 p-4 lg:p-8 rounded-[12px] lg:rounded-3xl">

      <DesktopMenu />
      <MobileMenu />

      <Link href="/" className="w-22 h-5 lg:w-32 lg:h-8 relative">
        <Image src="/assets/Logo.png" fill alt="logo" className="object-contain"  />
      </Link>

      <div className="flex items-center space-x-2.25 lg:space-x-10">

         <Link href="/" className="hidden lg:block">
             <Image src="/assets/serach.png" height={22} width={22} alt="search" />
        </Link>
        <Link href="/" className="w-4 h-4 lg:w-5.5 lg:h-5.5 relative">
            <Image src="/assets/Vector.png" fill alt="user" className="object-contain" />
        </Link>
        

        <div className="w-4 h-4 lg:w-8  lg:h-8 rounded-full flex items-center justify-center bg-[#ffa52f] text-[#232321]">
          <span className="font-primary text-[8px] lg:text-[16px]">0</span>
        </div>
      </div>
    </div>
  );
}


