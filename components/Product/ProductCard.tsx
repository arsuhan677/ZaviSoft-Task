// import React from "react";
// import Image from "next/image";

// interface ProductCardProps {
//   product: {
//     id: number;
//     name: string;
//     price: number;
//     img: string;
//   };
// }

// const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
//   return (
//     <div className="flex flex-col group">
//       <div className="relative aspect-square bg-white rounded-[24px] p-2 overflow-hidden border-4 border-white transition-all duration-300">
//         <div className="absolute top-0 left-0 bg-[#4A69E2] text-white px-5 py-2 rounded-br-2xl z-10 text-sm font-bold">
//           New
//         </div>

//         <div className="flex flex-row w-[318px] h-[350px] rounded-[28px] p-[8px] gap-[10px]">
//           <Image
//             src={product.img}
//             alt={product.name}
//             width={302}
//             height={334}
//             className="w-[302px] h-[334px] rounded-[24px] object-contain group-hover:scale-110 transition-transform duration-500"
//           />
//         </div>
//       </div>

//       <div className="mt-4 flex flex-col gap-3">
//         <h3 className="w-[318px] h-[56px] font-semibold text-[24px] leading-[28px] text-[#232321] flex-none order-0 grow-0">
//           {product.name}
//         </h3>

//         <button className="w-full bg-[#232321] text-white py-4 rounded-lg font-bold uppercase text-sm flex items-center justify-center gap-1.5 hover:bg-black transition-colors">
//           View Product -{" "}
//           <span className="text-[#FFA500]">${product.price}</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;


// import React from "react";
// // interface ProductCardProps {
// //   product: {
// //     id: number;
// //     name: string;
// //     price: number;
// //     img: string;
// //   };
// // }





// const ProductCard = (product: any) => {
//   console.log("product :>> ", product.product.title);
//   return (
//     <div className="flex flex-col group">
//       <div className="relative aspect-square bg-white rounded-[24px] p-2 overflow-hidden border-4 border-white transition-all duration-300">
//         <div className="absolute top-0 left-0 bg-[#4A69E2] text-white px-5 py-2 rounded-br-2xl z-10 text-sm font-bold">
//           New
//         </div>

//         <div className="flex flex-row w-[318px] h-[350px] rounded-[28px] p-[8px] gap-[10px]">
//           {/* <img src={product?.images[0]} alt="image" /> */}
//         </div>
//       </div>

//       <div className="mt-4 flex flex-col gap-3">
//         <h3 className="w-[318px] h-[56px] font-semibold text-[24px] leading-[28px] text-[#232321] flex-none order-0 grow-0">
//           {product.product.title}
//         </h3>

//         <button className="w-full bg-[#232321] text-white py-4 rounded-lg font-bold uppercase text-sm flex items-center justify-center gap-1.5 hover:bg-black transition-colors">
//           View Product -{" "}
//           <span className="text-[#FFA500]">${product.price}</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;



import { Product } from "@/features/products/productsSlice";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="flex flex-col group">
      <div className="relative aspect-square bg-white rounded-[24px] p-2 overflow-hidden border-4 border-white transition-all duration-300">
        
        <div className="absolute top-0 left-0 bg-[#4A69E2] text-white px-5 py-2 rounded-br-2xl z-10 text-sm font-bold">
          New
        </div>

        <div className="flex flex-row w-[318px] h-[350px] rounded-[28px] p-[8px] gap-[10px]">
          <Image
            src={product.images[0]}
            alt={product.title}
            width={318}
            height={350}
            className="object-cover rounded-[28px]"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <h3 className="w-[318px] h-[56px] font-semibold text-[24px] leading-[28px] text-[#232321] flex-none order-0 grow-0">
          {product.title}
        </h3>

        <Link href={`/product/${product.id}`}>
          <button className="w-full bg-[#232321] text-white py-4 rounded-lg font-bold uppercase text-sm flex items-center justify-center gap-1.5 hover:bg-black transition-colors">
            View Product -{" "}
            <span className="text-[#FFA500]">
              ${product.price}
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
