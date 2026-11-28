import React from "react";
import Section2 from "./section2";
import Section3 from "./sec3";
import Section4 from "./sec4";
import Section5 from "./sec5";
import Section6 from "./ContactSec6";
import BgLogo from "../assets/sec1-bg.png";
import BgBlur from "../assets/bg-blur.png";
import House from "../assets/house.png";
import ManArr from "../assets/man-arrow.png";

const Section1 = () => {
  return (
    <>
      <section
        id="home"
        className="relative flex w-full flex-col overflow-hidden bg-white"
      >
        <div className="relative flex w-full flex-col items-center px-5 pt-28 pb-12 sm:px-10 sm:pt-36 md:pt-44 lg:pt-52 lg:pb-20">
          <img
            src={BgLogo}
            alt=""
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-60"
          />

          <img
            src={BgBlur}
            alt=""
            className="pointer-events-none absolute right-0 top-10 z-10 h-64 w-64 rotate-[-140.53deg] object-contain opacity-100 blur-xl sm:h-96 sm:w-96 lg:top-[81px] lg:h-[576px] lg:w-[576px]"
          />

          <div className="relative z-20 mx-auto flex w-full max-w-[899px] flex-col items-center justify-center gap-6 text-center sm:gap-8">
            <h1 className="font-['Montserrat'] text-3xl font-medium leading-tight text-black sm:text-4xl lg:text-[48px] lg:leading-[1.4]">
              Elevate{" "}
              <span className="font-bold text-[#0078FF]">
                Real Estate Success
              </span>{" "}
              with Osumare&apos;s Digital Expertise
            </h1>

            <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
              Tailored Solutions for Thriving in the Digital Real Estate
              Landscape
            </p>

            <button
              type="button"
              className="h-12 w-full max-w-[408px] cursor-pointer rounded-full bg-[#0078FF] px-8 font-['Montserrat'] text-lg font-bold text-white transition-colors hover:bg-blue-700 sm:h-[56px] sm:text-xl lg:text-[24px]"
            >
              Get started
            </button>
          </div>

          <div className="relative z-20 mx-auto mt-10 w-full max-w-[796px] sm:mt-14 lg:mt-16">
            <img
              src={House}
              alt="Real estate digital marketing"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className="relative z-20 w-full bg-white px-5 py-12 sm:px-10 md:py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-center font-['Montserrat'] text-2xl font-bold text-[#000C1A] sm:text-3xl md:mb-14 lg:text-[32px] lg:leading-[48px]">
              Real Estate-Focused Digital Mastery
            </h2>

            <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
              <div className="flex w-full justify-center md:w-[42%]">
                <img
                  src={ManArr}
                  alt="Digital real estate growth"
                  className="h-auto w-full max-w-[507px] object-contain"
                />
              </div>

              <div className="flex w-full flex-col items-center gap-5 text-center md:w-[58%] md:items-start md:text-left">
                <h3 className="font-['Montserrat'] text-2xl font-bold leading-snug text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
                  Unlock the Potential of Digital Real Estate Excellence
                </h3>

                <p className="font-['Open_Sans'] text-base leading-relaxed text-[#333333] sm:text-lg lg:text-[20px] lg:leading-[32px]">
                  At Osumare, we understand that the real estate landscape
                  demands a digital presence that aligns with the intricacies of
                  property marketing. Our range of specialized services is
                  meticulously designed to catapult your brand&apos;s success in
                  the ever-evolving digital property market.
                </p>

                <button
                  type="button"
                  className="w-full cursor-pointer rounded-full bg-[#0078FF] px-10 py-4 font-['Montserrat'] text-base font-semibold text-white transition-colors duration-300 hover:bg-blue-700 sm:w-auto"
                >
                  Get started
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
    </>
  );
};

export default Section1;