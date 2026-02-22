// "use client";

// import ProductCard from "@/components/Product/ProductCrad";
// import { useSelector } from "react-redux";

// const ProductGrid = () => {
//   const products = useSelector((state: { products: [] }) => state.products);
//   return (
//     <section className="container mx-auto py-6 px-4 font-rubik">
//       <div className="flex justify-between items-end mb-10">
//         <h2 className="text-[74px] font-bold leading-[1.1] uppercase text-[#232321]">
//           Don’t miss out <br /> new drops
//         </h2>
//         <button className="bg-[#4A69E2] text-white px-8 py-4 rounded-lg font-bold uppercase text-sm hover:bg-blue-700 transition-all">
//           Shop New Drops
//         </button>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[16px]">
//         {products.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
        
//       </div>
//     </section>
//   );
// };

// export default ProductGrid;



// "use client";

// import { useSelector } from "react-redux";
// import ProductCard from "./ProductCard";


// const ProductGrid = () => {
//   const { products }: {products: []} = useSelector((state: { products: [] }) => state.products);

//   // console.log("products :>> ", products);
//   // console.log(Array.isArray(products));
//   return (
//     <section className="container mx-auto py-6 px-4 font-rubik">
//       {/* Header Section */}
//       <div className="flex justify-between items-end mb-10">
//         <h2 className="text-[74px] font-bold leading-[1.1] uppercase text-[#232321]">
//           Don’t miss out <br /> new drops
//         </h2>
//         <button className="bg-[#4A69E2] text-white px-8 py-4 rounded-lg font-bold uppercase text-sm hover:bg-blue-700 transition-all">
//           Shop New Drops
//         </button>
//       </div>

//       {/* Product Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[16px]">
//         {
//           products.length === 0 ? <div>No Products Found.</div> : (
//             products.map((pro, idx) => (
//              <ProductCard key={idx} product={pro} />
//             ))
//             )
//         }
//         {/* {mappedProducts.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))} */}
//       </div>
//     </section>
//   );
// };

// export default ProductGrid;


"use client";

import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";
import { RootState } from "@/lib/store";

const ProductGrid = () => {
  const { products } = useSelector(
    (state: RootState) => state.product
  );
  console.log("hello", products)

  return (
    <section className="container mx-auto py-20 px-4 font-rubik">
      
      {/* Header Section */}
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-[74px] font-bold leading-[1.1] uppercase text-[#232321]">
          Don’t miss out <br /> new drops
        </h2>

        <button className="bg-[#4A69E2] text-white px-8 py-4 rounded-lg font-bold uppercase text-sm hover:bg-blue-700 transition-all">
          Shop New Drops
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[16px]">
        {products.length === 0 ? (
          <div>No Products Found.</div>
        ) : (
          products.map((pro) => (
            <ProductCard key={pro.id} product={pro} />
          ))
        )}
      </div>
    </section>
  );
};

export default ProductGrid;