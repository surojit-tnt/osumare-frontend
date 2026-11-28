import React from "react";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="flex w-full flex-col items-center gap-6 text-center lg:gap-[29px]">
      <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-[#F5F5F5] sm:h-44 sm:w-44 lg:h-[190px] lg:w-[190px]">
        <img
          src={icon}
          alt={title}
          className="h-24 w-24 object-contain sm:h-28 sm:w-28 lg:h-32 lg:w-32"
        />
      </div>

      <div className="flex w-full flex-col items-center gap-3 lg:gap-4">
        <h3 className="font-['Montserrat'] text-xl font-bold leading-snug text-[#000C1A] sm:text-2xl lg:text-[24px] lg:leading-[48px]">
          {title}
        </h3>
        <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-lg lg:text-[24px] lg:leading-[36px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;