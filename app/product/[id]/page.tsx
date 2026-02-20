// "use client";

// import { useParams } from "next/navigation";
// import { useGetProductByIdQuery } from "@/redux/api/productApi";
// // import Loader from "@/components/Loader";
// // import ErrorState from "@/components/ErrorState";
// import { useDispatch } from "react-redux";
// // import { addToCart } from "@/redux/features/cartSlice";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const { data, isLoading, error } = useGetProductByIdQuery(id as string);

//   if (isLoading) return <Loader />;
//   if (error) return <ErrorState />;

//   return (
//     <div className="p-8 grid md:grid-cols-2 gap-8">
//       <img src={data.images[0]} alt={data.title} />
//       <div>
//         <h1 className="text-2xl font-bold">{data.title}</h1>
//         <p className="mt-4">{data.description}</p>
//         <p className="text-xl text-green-600 mt-4">${data.price}</p>

//         <button
//           onClick={() => dispatch(addToCart(data))}
//           className="bg-black text-white px-4 py-2 mt-4 rounded"
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }


import React from 'react'

export default function page() {
  return (
    <div>
      hello product page id
    </div>
  )
}
