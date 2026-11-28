import React from "react";
import FeatureCard from "../components/cardSec4";
import First from '../assets/cards4/1.png'
import Sec from '../assets/cards4/2.png'
import Thir from '../assets/cards4/3.png'
import Four from '../assets/cards4/4.png'
import Five from '../assets/cards4/5.png'
import Six from '../assets/cards4/6.png'
import Sev from '../assets/cards4/7.png'
import Eig from '../assets/cards4/8.png'
import House from '../assets/cards4/house.png'



const inquiriesData = [
  {
    id: 1,
    icon: First,
    title: "Call-to-Action Optimization",
    description:
      "Our carefully crafted CTAs guide potential buyers through the property journey, enhancing engagement and conversion rates.",
  },
  {
    id: 2,
    icon: Sec,
    title: "Landing Page Efficiency",
    description:
      "Tailored landing pages are designed for maximum property lead conversion. They provide seamless user experiences and clear pathways for inquiry submission.",
  },
  {
    id: 3,
    icon: Thir,
    title: "Social Proof Utilization",
    description:
      "Leverage the power of testimonials and success stories from satisfied buyers to build trust and credibility, encouraging hesitant prospects to take action",
  },
  {
    id: 4,
    icon: Four,
    title: "Mobile-Friendly Experience",
    description:
      "With a responsive design approach, our strategies ensure a seamless browsing experience across all devices. This responsiveness enhances engagement and conversions by accommodating the preferences of on-the-go property seekers.",
  },
];

const expertiseData = [
  {
    id: 1,
    icon: Five,
    title: "Effective CTAs",
    description:
      "See how our strategic CTAs drove a significant increase in property inquiries and accelerated sales for a real estate agency.",
  },
  {
    id: 2,
    icon: Six,
    title: "Conversion-Optimized Landing Pages",
    description:
      "Explore a case study where our landing page optimization increased property lead conversion rates by 30%",
  },
  {
    id: 3,
    icon: Sev,
    title: "Trust Building with Social Proof",
    description:
      "Discover how leveraging client testimonials boosted buyer confidence, leading to higher conversion rates for a property development project",
  },
  {
    id: 4,
    icon: Eig,
    title: "Mobile-First Success:",
    description:
      "Learn how our mobile-responsive design approach resulted in a 25% increase in inquiries from mobile users for a real estate agency.",
  },
];

const ConversionSection = () => {
  const houseIllustrationSrc = "";

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-white px-5 py-12 sm:px-10 md:py-16 xl:px-20 xl:py-24">
      <div className="flex w-full max-w-[1280px] flex-col items-center gap-20 lg:gap-28">
        <div className="flex w-full flex-col items-center gap-12 lg:gap-16">
          <div className="flex w-full max-w-[1278px] flex-col items-center gap-3 text-center sm:gap-4">
            <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
              Driving Property Inquiries to Conversions
            </h2>
            <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
              Streamlined Strategies for Real Estate Success
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-14 xl:gap-[98px]">
            <div className="flex w-full justify-center lg:w-[42%] xl:w-[500px] xl:shrink-0">
              <img
                src={House}
                alt="Optimized path to property purchase"
                className="h-auto w-full max-w-[500px] object-contain"
              />
            </div>

            <div className="flex w-full flex-col items-center gap-6 text-center lg:items-start lg:gap-8 lg:text-left xl:w-[682px]">
              <div className="flex w-full flex-col gap-3 sm:gap-4">
                <h3 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
                  Optimized Path to Property Purchase
                </h3>
                <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-lg lg:text-[24px] lg:leading-[36px]">
                  In the dynamic realm of real estate, the journey from a
                  property inquiry to a successful conversion demands a
                  well-crafted approach. At Osumare, we specialize in guiding
                  potential buyers through this journey seamlessly, maximizing
                  inquiries-turned-conversions with expert strategies.
                </p>
              </div>

              <button
                type="button"
                className="w-full cursor-pointer rounded-[32px] bg-[#0078FF] px-16 py-[16.5px] font-['Montserrat'] text-[18px] font-semibold leading-[28px] text-white transition-colors hover:bg-[#0062D1] sm:w-auto"
              >
                Get started
              </button>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-12 lg:gap-16">
          <h2 className="text-center font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
            Driving Property Inquiries to Conversions
          </h2>

          <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-[35px] md:gap-y-16">
            {inquiriesData.map((item) => (
              <FeatureCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-12 lg:gap-16">
          <h2 className="text-center font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
            Our Expertise in Action
          </h2>

          <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-[35px] md:gap-y-16">
            {expertiseData.map((item) => (
              <FeatureCard
                key={item.id}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>

        <div className="relative flex w-full justify-center py-8 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[285px] top-1/2 h-[576px] w-[576px] -translate-y-1/2 -rotate-[140.53deg] rounded-full bg-[#409AFF] opacity-25 blur-[167px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[150px] top-1/2 h-[630px] w-[382px] -translate-y-1/2 rotate-[126.03deg] rounded-full bg-[#FF725E] opacity-25 blur-[167px]"
          />

          <div className="relative z-10 flex w-full max-w-[779px] flex-col items-center gap-6 text-center sm:gap-8">
            <div className="flex w-full flex-col items-center gap-3 sm:gap-4">
              <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
                Your Peace of Mind
              </h2>
              <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
                Through our conversion-focused strategies, we ensure that
                property seekers are not just visitors, but engaged prospects
                ready to make their next move in the real estate market
              </p>
            </div>

            <button
              type="button"
              className="w-full cursor-pointer rounded-[32px] bg-[#0078FF] px-16 py-[16.5px] font-['Montserrat'] text-[18px] font-semibold leading-[28px] text-white transition-colors hover:bg-[#0062D1] sm:w-auto"
            >
              Get started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConversionSection;