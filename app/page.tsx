"use client";

import Categories from "@/components/Category/Categories";
import HeroText from "@/components/Home/HeroText";
import HeroThumble from "@/components/Home/HeroThumble";
import ProductGrid from "@/components/Product/ProductGrid";
import ReviewsSection from "@/components/Reviews/Reviews";
import { fetchCategories } from "@/features/category/categoriesSlice";
import { fetchProducts } from "@/features/products/productsSlice";
import { AppDispatch } from "@/lib/store";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);
  return (
    <div className="">
      <HeroText />
      <HeroThumble />
      <ProductGrid />
      <Categories />
      <ReviewsSection />
    </div>
  );
}
