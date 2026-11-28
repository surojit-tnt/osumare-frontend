import React from "react";

const TestimonialCard = ({ videoThumbnail, avatar, quoteIcon, name, quote }) => {
  return (
    <div className="flex w-full max-w-[1117px] flex-col items-center gap-8 rounded-[16px] bg-white p-5 shadow-[0px_20px_40px_0px_rgba(0,0,0,0.08)] sm:p-8 lg:flex-row lg:p-[50px_44px] lg:gap-8">
      <div className="relative flex h-[240px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#F9F9F9] sm:h-[360px] lg:h-[464px] lg:w-[54%] xl:w-[600px]">
        <img
          src={videoThumbnail}
          alt={name}
          className="h-full w-full object-cover"
        />
        <button
          type="button"
          aria-label="Play video"
          className="absolute flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#000C1A] shadow-md transition-transform hover:scale-105 sm:h-20 sm:w-20"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
          >
            <path d="M8 5.14v14l11-7-11-7z" />
          </svg>
        </button>
      </div>

      <div className="flex w-full flex-col gap-5 lg:w-[46%] lg:gap-[25px] xl:w-[397px]">
        <div className="flex w-full items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#F5F5F5] sm:h-20 sm:w-20">
              <img
                src={avatar}
                alt={name}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="font-['Poppins'] text-base font-bold leading-[27px] text-[#010103] sm:text-[18px]">
              {name}
            </span>
          </div>

          <img
            src={quoteIcon}
            alt="Quote"
            className="h-10 w-10 shrink-0 object-contain sm:h-14 sm:w-14"
          />
        </div>

        <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#010103] sm:text-xl lg:text-[24px] lg:leading-[36px]">
          {quote}
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;