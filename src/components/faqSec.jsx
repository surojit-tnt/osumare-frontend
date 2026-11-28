import React from "react";

const FaqItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div
      className={`w-full overflow-hidden bg-white transition-shadow ${
        isOpen
          ? "rounded-b-[8px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.10)]"
          : "border-b border-[#EFEFEF]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-all sm:px-[45px] sm:py-5 ${
          isOpen
            ? "bg-[#0078FF] text-white shadow-[0px_10px_15px_0px_rgba(0,120,255,0.35)]"
            : "bg-white text-[#010103] hover:bg-[#F9F9F9]"
        }`}
      >
        <span className="font-['Montserrat'] text-base font-semibold leading-7 sm:text-[18px]">
          {question}
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-white" : "text-[#010103]"
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="px-5 py-5 sm:py-7 sm:pl-[45px] sm:pr-[51px]">
          <p className="font-['Open_Sans'] text-sm font-normal leading-6 text-[#706F7B] sm:text-[16px]">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default FaqItem;