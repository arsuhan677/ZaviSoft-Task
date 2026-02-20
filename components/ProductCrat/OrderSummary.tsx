"use client";
import React from 'react';

interface OrderSummaryProps {
  quantity: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

const OrderSummary = ({ quantity, subtotal, deliveryFee, total }: OrderSummaryProps) => {
  return (
    <div className="p-2">
      <h3 className="text-2xl font-bold mb-6">Order Summary</h3>
      
      <div className="space-y-3 mb-8">
        <div className="flex justify-between text-[15px] font-medium">
          <span>{quantity} ITEM{quantity > 1 ? 'S' : ''}</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-[15px] font-medium">
          <span>Delivery</span>
          <span>${deliveryFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-[15px] font-medium">
          <span>Sales Tax</span>
          <span>-</span>
        </div>
        <div className="mb-8 flex justify-between items-center pt-4">
          <span className="text-xl font-bold">Total</span>
          <span className="text-xl font-bold">${total.toFixed(2)}</span>
        </div>
      </div>

      <button className="w-full bg-[#111] text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all active:scale-[0.98]">
        Checkout
      </button>

      <div className="mt-1">
        <button className="text-[13px] font-bold underline underline-offset-4">
          Use a promo code
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;