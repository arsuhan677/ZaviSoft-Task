"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";

interface ProductInfoProps {
  product: {
    name: string;
    price: number;
    colors: string[];
    sizes: string[];
    description: string;
    category: string;
  };
}

const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <div className="lg:col-span-4 flex flex-col gap-6">
      <div>
        <span className="bg-[#4A69E2] text-white text-[12px] font-bold px-3 py-1.5 rounded-lg uppercase inline-block">
          {product.category || "New Release"}
        </span>
        <h1 className="text-[32px] md:text-[36px] font-bold text-[#232321] leading-[1.1] mt-4 uppercase">
          {product.name}
        </h1>
        <p className="text-[#4A69E2] text-[24px] font-bold mt-2">
          ${product.price.toFixed(2)}
        </p>
      </div>

      <div className="space-y-3">
        <p className="font-bold text-[#232321] uppercase text-[14px]">Color</p>
        <div className="flex gap-3">
          {product.colors.map((color, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-full border-2 border-black p-0.5 cursor-pointer"
              style={{ backgroundColor: color }}
            >
              {i === 0 && (
                <div className="w-full h-full rounded-full border border-white" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="font-bold text-[#232321] uppercase text-[14px]">Size</p>
          <button className="text-[13px] font-bold border-b-2 border-[#232321]">
            SIZE CHART
          </button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSize(s)}
              className={`py-3 rounded-lg font-bold text-[14px] transition-all border ${
                selectedSize === s
                  ? "bg-[#232321] text-white"
                  : "bg-white text-[#232321] hover:bg-gray-50 border-transparent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <div className="flex gap-2">
          <button className="flex-1 bg-[#232321] text-white font-bold py-4 rounded-lg uppercase text-[14px]">
            Add to Cart
          </button>
          <button className="p-4 bg-[#232321] text-white rounded-lg">
            <Heart size={20} />
          </button>
        </div>
        <button className="w-full bg-[#4A69E2] text-white font-bold py-4 rounded-lg uppercase text-[14px]">
          Buy It Now
        </button>
      </div>

      <div className="pt-6 border-t border-gray-300">
        <p className="font-bold text-[#232321] uppercase text-[14px] mb-2">
          About the product
        </p>
        <p className="text-[14px] text-[#232321] opacity-80 leading-relaxed">
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;
