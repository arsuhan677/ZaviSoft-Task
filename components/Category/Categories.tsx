// "use client";

// import { useRef } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

// export default function CategoriesSection() {
//   const scrollRef = useRef(null);

//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       const scrollAmount = window.innerWidth / 2;
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   const categories = [
//     {
//       id: 1,
//       title: "LIFESTYLE",
//       subTitle: "SHOES",
//       img: "/images/www.png",
//       color: "#F2F2F2",
//     },
//     {
//       id: 2,
//       title: "BASKETBALL",
//       subTitle: "SHOES",
//       img: "/images/www.png",
//       color: "#EDEDED",
//     },
//     {
//       id: 3,
//       title: "RUNNING",
//       subTitle: "SHOES",
//       img: "/images/www.png",
//       color: "#F2F2F2",
//     },
//     {
//       id: 4,
//       title: "OUTDOOR",
//       subTitle: "SHOES",
//       img: "/images/www.png",
//       color: "#EDEDED",
//     },
//   ];

//   return (
//     <section className="bg-[#232321] pt-16\ pb-0 w-full overflow-hidden">
//       <div className="flex justify-between items-center mb-10 px-6 md:px-12 max-w-[1440px] mx-auto">
//         <h2 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter">
//           CATEGORIES
//         </h2>

//         <div className="flex gap-2">
//           <button
//             onClick={() => scroll("left")}
//             className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto gap-0 scroll-smooth no-scrollbar snap-x snap-mandatory w-full"
//         style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//       >
//         <style jsx>{`
//           .no-scrollbar::-webkit-scrollbar {
//             display: none;
//           }
//         `}</style>

//         {categories.map((item, index) => (
//           <div
//             key={index}
//             className={`min-w-full md:min-w-[50%] snap-start p-8 md:p-12 md:px-6 flex flex-col justify-between h-[500px] md:h-[600px] flex-shrink-0 
//               ${index === 0 ? "rounded-tl-[48px]" : ""}
//             `}
//             style={{ backgroundColor: item.color }}
//           >
//             <div className="flex-1 flex items-center justify-center">
//               <Image
//                 src={item.img}
//                 alt={item.title}
//                 width={550}
//                 height={350}
//                 className="object-contain hover:scale-105 transition-transform duration-500"
//               />
//             </div>

//             <div className="flex justify-between items-end">
//               <div>
//                 <h3 className="text-2xl md:text-3xl font-black text-[#232321] leading-none uppercase tracking-tighter">
//                   {item.title}
//                 </h3>
//                 <h3 className="text-2xl md:text-3xl font-black text-[#232321] leading-none uppercase tracking-tighter">
//                   {item.subTitle}
//                 </h3>
//               </div>

//               <button className="w-10 h-10 md:w-12 md:h-12 bg-[#232321] text-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform">
//                 <ArrowUpRight size={24} />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



// "use client";

// import { useRef } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
// import { useSelector } from "react-redux";
// import { RootState } from "@/lib/store";

// export default function CategoriesSection() {
//   const scrollRef = useRef<HTMLDivElement>(null);
  
//   const { categories, loading, error } = useSelector((state: RootState) => state.categorie);

//   const scroll = (direction: "left" | "right") => {
//     if (scrollRef.current) {
//       const scrollAmount = window.innerWidth / 2;
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   // Design-er matching color maintain korar jonno logic
//   const bgColors = ["#F2F2F2", "#EDEDED", "#F2F2F2", "#EDEDED"];

//   if (loading) return <div className="py-10 text-center text-white">Loading...</div>;
//   if (error) return <div className="py-10 text-center text-red-500">{error}</div>;

//   return (
//     <section className="bg-[#232321] pt-16 pb-0 w-full overflow-hidden">
//       <div className="flex justify-between items-center mb-10 px-6 md:px-12 max-w-[1440px] mx-auto">
//         <h2 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter">
//           CATEGORIES
//         </h2>

//         <div className="flex gap-2">
//           <button
//             onClick={() => scroll("left")}
//             className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto gap-0 scroll-smooth no-scrollbar snap-x snap-mandatory w-full"
//         style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
//       >
//         <style jsx>{`
//           .no-scrollbar::-webkit-scrollbar {
//             display: none;
//           }
//         `}</style>

//         {categories.map((item, index) => (
//           <div
//             key={item.id}
//             className={`min-w-full md:min-w-[50%] snap-start p-8 md:p-12 md:px-6 flex flex-col justify-between h-[500px] md:h-[600px] flex-shrink-0 
//               ${index === 0 ? "rounded-tl-[48px]" : ""}
//             `}
//             style={{ backgroundColor: bgColors[index % bgColors.length] }}
//           >
//             <div className="flex-1 flex items-center justify-center">
//               <Image
//                 src={item.image || "/images/www.png"} 
//                 alt="category image"
//                 width={550}
//                 height={350}
//                 className="object-contain hover:scale-105 transition-transform duration-500 max-h-[80%]"
//               />
//             </div>

//             <div className="flex justify-between items-end">
//               <div>
//                 <h3 className="text-2xl md:text-3xl font-black text-[#232321] leading-none uppercase tracking-tighter">
//                   {item.name}
//                 </h3>
//               </div>

//               <button className="w-10 h-10 md:w-12 md:h-12 bg-[#232321] text-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform">
//                 <ArrowUpRight size={24} />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }






"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/lib/store";
import { fetchCategories } from "@/features/category/categoriesSlice";

export default function CategoriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { categories, loading, error } = useSelector((state: RootState) => state.categorie);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    console.debug("Categories from store:", categories);
  }, [categories]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth / 2;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const bgColors = ["#F2F2F2", "#EDEDED", "#F2F2F2", "#EDEDED"];

  if (loading) return <div className="py-10 text-center text-white">Loading...</div>;
  if (error) return <div className="py-10 text-center text-red-500">{error}</div>;

  return (
    <section className="bg-[#232321] pt-16 pb-0 w-full overflow-hidden">
      <div className="flex justify-between items-center mb-10 px-6 md:px-12 max-w-[1440px] mx-auto">
        <h2 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter">
          CATEGORIES
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 bg-[#4A4943] text-white rounded-md flex items-center justify-center hover:bg-white hover:text-black transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-0 scroll-smooth no-scrollbar snap-x snap-mandatory w-full"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style jsx>{`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>

        {categories.map((item, index) => {
          const validImageSrc = item.image && item.image.trim() !== "" ? item.image : "/images/www.png";

          return (
            <div
              key={item.id}
              className={`min-w-full md:min-w-[50%] snap-start p-8 md:p-12 md:px-6 flex flex-col justify-between h-[500px] md:h-[600px] flex-shrink-0 
                ${index === 0 ? "rounded-tl-[48px]" : ""}
              `}
              style={{ backgroundColor: bgColors[index % bgColors.length] }}
            >
              <div className="flex-1 flex items-center justify-center">
                <Image
                  src={validImageSrc}
                  alt={item.name || "category image"}
                  width={450}
                  height={320}
                  className="object-contain hover:scale-105 transition-transform duration-500 max-h-[80%]"
                />
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-[#232321] leading-none uppercase tracking-tighter">
                    {item.name}
                  </h3>
                </div>

                <button className="w-10 h-10 md:w-12 md:h-12 bg-[#232321] text-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform">
                  <ArrowUpRight size={24} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}