"use client";

import React, { useEffect } from "react";
import ProductCard from "@/components/Product/ProductCrad";

const ProductGrid = () => {
  return (
    <section className="container mx-auto py-6 px-4 font-rubik">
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
        {/* {Products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))} */}
        {/* {mappedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))} */}
      </div>
    </section>
  );
};

export default ProductGrid;
