"use client";

import Categories from "@/components/Category/Categories";
import HeroText from "@/components/Home/HeroText";
import HeroThumble from "@/components/Home/HeroThumble";
import ProductGrid from "@/components/Product/ProductGrid";
import ReviewsSection from "@/components/Reviews/Reviews";
// import { useGetProductsQuery } from "@/redux/api/productApi";
// import HeroSection from "@/components/HeroSection";
// import HeroTitle from "@/components/HeroTitle";


export default function Home() {
  return (
    <div className="">
    {/* // <div className="space-y-10 p-6 bg-[#E7E7E3]"> */}
      <HeroText />
      <HeroThumble />
      <ProductGrid />
      <Categories />
      <ReviewsSection />
    </div>
  );
}
