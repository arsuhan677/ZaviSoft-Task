"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/Button";

interface ProductInfoProps {
  product: {
    id: number;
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
        <h1 className="lg:text-[32px] text-[20px] font-bold text-[#232321] leading-[1.1] mt-4 uppercase">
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
        <div className="grid lg:grid-cols-8 grid-cols-6 gap-2">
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
      <div className="flex flex-col gap-[10px]">
        <div className="flex gap-[8px]">
          <Link href={`/product/${product.id}`} passHref className="w-[430px] h-[48px]">
            <Button variant="primary" fullWidth className="uppercase">
              add to card
            </Button>
          </Link>
          <button className="h-[44px] w-[55px] items-center justify-center flex bg-[#232321] text-white rounded-lg">
            <Heart size={20} />
          </button>
        </div>
        <Link href={`/product/${product.id}`} passHref className="">
          <Button variant="secondary" fullWidth className="uppercase bg-[#4A69E2]">
            buy it now
          </Button>
        </Link>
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
