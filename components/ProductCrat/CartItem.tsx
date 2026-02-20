"use client";
import React from 'react';

interface CartItemProps {
  size: number;
  setSize: (size: number) => void;
  quantity: number;
  setQuantity: (qty: number) => void;
  subtotal: number;
}

const CartItem = ({ size, setSize, quantity, setQuantity, subtotal }: CartItemProps) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="text-2xl font-bold mb-1">Your Bag</h3>
      <p className="text-[12px] text-gray-500 mb-8 font-medium">
        Items in your bag not reserved- check out now to make them yours.
      </p>

      <div className="flex flex-col sm:flex-row gap-6">
        <div className="bg-[#eceef0] rounded-xl p-4 w-full sm:w-[200px] aspect-square flex items-center justify-center">
          <img 
            src="https://assets.adidas.com/images/w_600,f_auto,q_auto/4e29899738f64ef29813ae6600c02506_9366/Dropset_Trainer_Shoes_Blue_GX7952_01_standard.jpg" 
            alt="Product"
            className="mix-blend-multiply object-contain h-full w-full"
          />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-bold text-lg uppercase tracking-tight">DROPSET TRAINER SHOES</h4>
              <p className="text-[14px] text-gray-500">Men's Road Running Shoes</p>
              <p className="text-[14px] text-gray-500">Enamel Blue/ University White</p>
            </div>
            <span className="text-[#4c6cf4] font-bold text-lg">${subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-8 flex gap-8">
            <div className="relative border-b-2 border-black pb-1 min-w-[70px]">
              <select 
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="appearance-none bg-transparent w-full text-sm font-bold pr-6 outline-none cursor-pointer"
              >
                {[8, 9, 10, 11, 12].map((s) => (
                  <option key={s} value={s}>Size {s}</option>
                ))}
              </select>
              <div className="absolute right-0 top-1 pointer-events-none">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>

            <div className="relative border-b-2 border-black pb-1 min-w-[90px]">
              <select 
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="appearance-none bg-transparent w-full text-sm font-bold pr-6 outline-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((q) => (
                  <option key={q} value={q}>Quantity {q}</option>
                ))}
              </select>
              <div className="absolute right-0 top-1 pointer-events-none">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-6">
            <button className="text-black hover:scale-110 transition">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            </button>
            <button className="text-black hover:scale-110 transition">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2.01 1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;