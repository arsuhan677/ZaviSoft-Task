"use client";

import React from "react";
import Image from "next/image";

interface GalleryProps {
  images: string[];
}

const ProductGallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="lg:col-span-8">
      <div className="block md:hidden">
        <div className="relative aspect-square bg-white rounded-[24px] overflow-hidden mb-4">
          <Image
            src={images[0] || "/placeholder.png"}
            alt="product"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${i === 0 ? "bg-blue-600" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative w-20 h-20 flex-shrink-0 rounded-[16px] overflow-hidden bg-white border"
            >
              <Image src={img} alt="thumb" fill className="object-cover " />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:grid grid-cols-2 gap-4">
        {images.slice(0, 4).map((img, i) => {
          const roundedClass =
            i === 0
              ? "rounded-tl-[48px] "
              : i === 1
                ? "rounded-tr-[48px] "
                : i === 2
                  ? "rounded-bl-[48px] "
                  : i === 3
                    ? "rounded-br-[48px] "
                    : "";

          return (
            <div
              key={i}
              className={`relative aspect-square bg-white overflow-hidden ${roundedClass}`}
            >
              <Image src={img} alt="product" fill className="object-cover" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductGallery;
