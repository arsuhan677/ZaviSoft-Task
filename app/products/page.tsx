"use client";

import ProductGallery from "@/components/Gallery/ProductGallery";
import ProductInfo from "@/components/Gallery/ProductInfo";


// এই ফাংশনটি এপিআই থেকে ডাটা নিয়ে আসবে
async function getProduct(id: string) {
  // const res = await fetch(`https://api.example.com/products/${id}`);
  // return res.json();
  
  // ডামি ডাটা (API না থাকলে যা দেখাবে)
  return {
    name: "Adidas 4DFWD X Parley Running Shoes",
    price: 125.00,
    category: "New Release",
    colors: ["#2E3544", "#717E6D"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46", "47"],
    images: ["/images/shose.png", "/images/review.png", "/images/review.png", "/images/review.png"],
    description: "Shadow Navy / Army Green. This product is excluded from all promotional discounts and offers."
  };
}

export default async function Page() {
  const product = await getProduct("1");

  return (
    <div className="bg-[#E7E7E3] min-h-screen p-4 md:p-10 font-sans">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}