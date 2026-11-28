import React from "react";

const InsightCard = ({ icon, title, description }) => {
  return (
    <div className="flex w-full min-h-[130px] items-center gap-4 rounded-[16px] border border-[#EFEFEF] bg-white px-6 py-6 shadow-[-2px_4px_32px_0px_rgba(235,235,235,0.6)] transition-shadow hover:shadow-md sm:min-h-[153px] sm:px-8">
      <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5F5F5]">
        <img
          src={icon}
          alt={title}
          className="h-6 w-6 object-contain"
        />
      </div>

      <div className="flex flex-col gap-2 text-left">
        <h3 className="font-['Poppins'] text-lg font-semibold leading-snug text-[#000C1A] sm:text-[24px] sm:leading-[31.2px]">
          {title}
        </h3>
        <p className="font-['Inter'] text-sm font-normal leading-6 tracking-[-0.02em] text-[#333333] sm:text-[16px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default InsightCard;