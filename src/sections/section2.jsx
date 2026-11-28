import React from "react";
import ServiceCard from "../components/cardsSec2";
import First from '../assets/cards/1.png'
import Sec from '../assets/cards/2.png'
import Thir from '../assets/cards/3.png'
import Four from '../assets/cards/4.png'
import Five from '../assets/cards/5.png'
import Six from '../assets/cards/6.png'
import Sev from '../assets/cards/7.png'
import Eig from '../assets/cards/8.png'

const servicesData = [
  {
    id: 1,
    icon: First,
    title: "Automotive SEO",
    description:
      "Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today",
  },
  {
    id: 2,
    icon: Sec,
    title: "PPC Precision",
    description:
      "Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.",
  },
  {
    id: 3,
    icon: Thir,
    title: "Social Acceleration",
    description:
      "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
  },
  {
    id: 4,
    icon: Four,
    title: "Content Excellence",
    description:
      "Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.",
  },
  {
    id: 5,
    icon: Five,
    title: "Web Design",
    description:
      "Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.",
  },
  {
    id: 6,
    icon: Six,
    title: "Data-Driven Insights",
    description:
      "Leverage data to refine your strategies, making informed decisions that drive revenue growth.",
  },
  {
    id: 7,
    icon: Sev,
    title: "End-to-End Solutions",
    description:
      "From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.",
  },
  {
    id: 8,
    icon: Eig,
    title: "Video marketing",
    description:
      "Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.",
  },
];

const ServicesSection = () => {
  return (
    <section className="flex w-full justify-center bg-[#F9F9F9] px-5 py-12 sm:px-10 md:py-16 xl:px-[81px] xl:py-[91px]">
      <div className="flex w-full max-w-[1278px] flex-col items-center gap-12 lg:gap-[68px]">
      
        <div className="flex w-full flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
            Our Service Offerings
          </h2>
          <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
            Strategies that Drive Property Market Excellence
          </p>
        </div>

     
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-[30px]">
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

     
        <button
          type="button"
          className="w-full cursor-pointer rounded-[32px] bg-[#0078FF] px-16 py-4 font-['Montserrat'] text-base font-semibold leading-7 text-white transition-colors hover:bg-[#0062D1] sm:w-auto sm:text-[18px]"
        >
          Get started
        </button>
      </div>
    </section>
  );
};

export default ServicesSection;