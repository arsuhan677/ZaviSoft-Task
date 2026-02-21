import React from "react";

const HeroText = () => {
  return (
    <div className="w-full lg:w-full container mx-auto flex justify-center py-4">
      <h1
        className={`
          font-rubik
          font-bold
          lg:text-[223.5px]
          text-[60px]
          leading-[100%]
          uppercase
          tracking-[0%]
          w-[354px]
          h-[71px]
          lg:w-[1318px]
          lg:h-[265px]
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
