import React from "react";
import InsightCard from "../components/cardsSec3";
import ShitMan from '../assets/cards2/main.png'
import Fir from '../assets/cards2/1.png'
import Sec from '../assets/cards2/2.png'
import TH from '../assets/cards2/3.png'
import Four from '../assets/cards2/4.png'
// import ShitMan from '../assets/cards2/main.png'

const insightsData = [
  {
    id: 1,
    icon: Fir,
    title: "Market Trends Analysis",
    description: "Predictive insights to guide real estate strategies.",
  },
  {
    id: 2,
    icon: Sec,
    title: "Targeted Buyer Persona",
    description: "Understand and connect with your ideal property buyers.",
  },
  {
    id: 3,
    icon: TH,
    title: "Competitor Insights",
    description: "Stand out in the property market with informed strategies.",
  },
  {
    id: 4,
    icon: Four,
    title: "Visual Content Appeal",
    description:
      "Captivate buyers with appealing visuals and immersive experiences.",
  },
];

const DigitalLandscapeSection = () => {
  const illustrationSrc = "";

  return (
    <section className="flex w-full justify-center bg-white px-5 py-12 sm:px-10 md:py-16 xl:px-20 xl:py-24">
      <div className="flex w-full max-w-[1280px] flex-col items-center gap-10 lg:gap-16">
        {/* Header */}
        <div className="flex w-full flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
            Navigating Real Estate&apos;s Digital Landscape
          </h2>
          <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
            Insights for Real Estate Marketing Advantage
          </p>
        </div>

        {/* Content: Cards overlapping the right illustration box on desktop */}
        <div className="flex w-full flex-col-reverse items-center gap-8 lg:flex-row lg:items-center lg:gap-0">
          {/* Left Column: Cards (Frame 5) */}
          <div className="relative z-10 flex w-full flex-col gap-4 lg:w-[52%] xl:w-[586px] xl:shrink-0">
            {insightsData.map((item) => (
              <InsightCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          {/* Right Column: Illustration Box (Frame 892) */}
          <div className="flex w-full items-center justify-center rounded-[32px] bg-[#F9F9F9] p-6 sm:p-10 lg:-ml-16 lg:min-h-[640px] lg:w-[56%] lg:pl-24 xl:-ml-[99px] xl:h-[736px] xl:w-[793px] xl:shrink-0 xl:pl-[110px]">
            <img
              src={ShitMan}
              alt="Real estate digital marketing expert"
              className="h-auto w-full max-w-[746px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalLandscapeSection;