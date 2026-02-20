"use client";
import CartItem from '@/components/ProductCrat/CartItem';
import OrderSummary from '@/components/ProductCrat/OrderSummary';
import React, { useState } from 'react';


const ShoppingBag = () => {
  const [size, setSize] = useState(10);
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 130.00;
  const deliveryFee = 6.99;

  const subtotal = unitPrice * quantity;
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-[#ebedee] min-h-screen p-4 md:p-12 font-sans text-[#111]">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-8">
          <h2 className="text-2xl font-black uppercase italic">Saving to celebrate</h2>
          <p className="text-[13px] mt-2 text-gray-700">
            Enjoy up to 60% off thousands of styles during the End of Year sale - while supplies last. No code needed.
          </p>
          <p className="text-[13px] mt-2 text-gray-700">
            <span className="underline font-bold cursor-pointer">Join us</span> or <span className="underline font-bold cursor-pointer">Sign-in</span>
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-[65%]">
            <CartItem 
              size={size} 
              setSize={setSize} 
              quantity={quantity} 
              setQuantity={setQuantity} 
              subtotal={subtotal} 
            />
          </div>

          <div className="w-full md:w-[35%]">
            <OrderSummary 
              quantity={quantity} 
              subtotal={subtotal} 
              deliveryFee={deliveryFee} 
              total={total} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingBag;