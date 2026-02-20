import React from "react";

const HeroText = () => {
  return (
    <div className="w-full container mx-auto  flex justify-center py-4">
      <h1
        className={`
          font-rubik
          font-bold
          text-[210.5px]
          leading-[100%]
          uppercase
          tracking-[0%]
          w-[1318px]
          h-[265px]
          flex flex-wrap justify-center items-center
        `}
      >
        <span className="text-[#232321]">DO IT&nbsp;</span>
        <span className="text-[#4A69E2]">RIGHT</span>
      </h1>
    </div>
  );
};

export default HeroText;
