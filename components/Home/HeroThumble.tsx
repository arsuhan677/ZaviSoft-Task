import React from "react";
import Image from "next/image";

const HeroThumble = () => {
  return (
    <div className="container mx-auto px-4 flex justify-center items-center py-6 min-h-screen">
      <div className="relative w-[1320px] h-[750px] rounded-[64px] bg-[#232321]">
        <div className="absolute inset-0 w-full h-full opacity-90">
          <Image
            src="/images/hhh.jpg"
            alt="Nike Air Max"
            fill
            className="object-cover rounded-[64px]"
            priority
          />
        </div>

        <div className="absolute top-[80px] left-0 bg-black text-white py-4 px-4 rounded-r-xl">
          <p className="[writing-mode:vertical-lr] rotate-180 text-xs font-medium tracking-widest">
            Nike product of the year
          </p>
        </div>

        <div className="absolute bottom-16 left-16 z-10 max-w-lg">
          <h1 className="font-rubik font-semibold text-[74px] leading-none uppercase text-white mb-4">
            NIKE AIR MAX
          </h1>
          <p className="text-white text-lg font-light mb-8 max-w-[320px]">
            Nike introducing the new air max for everyone's comfort
          </p>
          <button className="bg-[#4A69E2] text-white px-8 py-4 rounded-lg font-bold uppercase hover:bg-blue-700 transition-colors">
            Shop Now
          </button>
        </div>

        <div className="absolute bottom-10 right-10 flex flex-col gap-4">
          <div className="w-[160px] h-[160px] rounded-[32px] border-3 border-solid border-white overflow-hidden bg-white/10 backdrop-blur-sm">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="/images/hhh1.jpg"
                alt="thumbnail"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Thumbnail 2 */}
          <div className="w-[160px] h-[160px] rounded-[32px] border-3 border-solid border-white overflow-hidden bg-white/10 backdrop-blur-sm">
            <div className="relative w-full h-full rounded-[24px] overflow-hidden">
              <Image
                src="/images/hhh1.jpg"
                alt="thumbnail"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroThumble;
