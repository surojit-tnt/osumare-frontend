import React from "react";

const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="flex w-full min-h-[239px] flex-col items-center gap-4 rounded-lg bg-white px-4 py-8 text-center shadow-[-3px_4px_16px_0px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-md">
      <div className="flex w-full flex-col items-center gap-2">
        <div className="flex h-[52px] w-[52px] items-center justify-center overflow-hidden rounded-full bg-[#F5F5F5]">
          <img
            src={icon}
            alt={title}
            className="h-6 w-6 object-contain"
          />
        </div>
        <h3 className="font-['Montserrat'] text-[18px] font-bold leading-[22.5px] text-[#000C1A]">
          {title}
        </h3>
      </div>

      <p className="font-['Open_Sans'] text-[14px] font-normal leading-snug text-[#333333]">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;