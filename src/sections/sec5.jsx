import React, { useState } from "react";
import TestimonialCard from "../components/cardSec5";
import FaqItem from "../components/faqSec";

import VideoImg from '../assets/cards5/man.png'
import CommaIcon from '../assets/cards5/comma.png'
import Five from '../assets/cards4/5.png'
import Six from '../assets/cards4/6.png'
import Sev from '../assets/cards4/7.png'
import Eig from '../assets/cards4/8.png'

const testimonialsData = [
  {
    id: 1,
    videoThumbnail: VideoImg,
    avatar: VideoImg,
    quoteIcon: CommaIcon,
    name: "Tabish khan",
    quote:
      "Osumare's expertise in pharma marketing is unparalleled. Their strategies helped us navigate complex regulations while driving remarkable growth.",
  },
];

const faqData = [
  {
    id: 1,
    question: "3. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
  {
    id: 2,
    question: "3. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
  {
    id: 3,
    question: "3. How does Osumare measure campaign success?",
    answer:
      "We believe in measurable results. Our data-driven approach means that every campaign's performance is tracked, analyzed, and refined for optimal outcomes. We provide regular reports that detail key metrics, giving you clear insights into how our strategies are driving growth for your brand.",
  },
];

const TestimonialsAndFaqSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState(3);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const handleFaqToggle = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const activeTestimonial = testimonialsData[currentIndex];

  return (
    <section className="flex w-full justify-center bg-gradient-to-b from-white to-[#F9F9F9] px-5 py-16 sm:px-10 md:py-20 xl:px-20 xl:py-[83px]">
      <div className="flex w-full max-w-[1280px] flex-col items-center gap-20 lg:gap-36">
        <div className="flex w-full flex-col items-center gap-10 lg:gap-16">
          <div className="flex w-full max-w-[1040px] flex-col items-center gap-3 text-center sm:gap-4">
            <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
              What Our Pharma Partners Say
            </h2>
            <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
              Driving Transformations, One Brand at a Time
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-8 lg:gap-10">
            <TestimonialCard
              videoThumbnail={activeTestimonial.videoThumbnail}
              avatar={activeTestimonial.avatar}
              quoteIcon={activeTestimonial.quoteIcon}
              name={activeTestimonial.name}
              quote={activeTestimonial.quote}
            />

            <div className="flex items-center gap-6 sm:gap-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0078FF] bg-white text-[#0078FF] transition-colors hover:bg-[#0078FF] hover:text-white sm:h-[60px] sm:w-[60px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                >
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0078FF] bg-white text-[#0078FF] transition-colors hover:bg-[#0078FF] hover:text-white sm:h-[60px] sm:w-[60px]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 sm:h-6 sm:w-6"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-12 lg:gap-16">
          <div className="flex w-full max-w-[1030px] flex-col items-center gap-3 text-center sm:gap-4">
            <h2 className="font-['Montserrat'] text-2xl font-bold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[984px] font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
              Pinpoint your audience with precision, ensuring your marketing
              efforts reach those most likely to engage with your brand.
            </p>
          </div>

          <div className="flex w-full max-w-[800px] flex-col rounded-[8px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.08)]">
            {faqData.map((faq) => (
              <FaqItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaqId === faq.id}
                onToggle={() => handleFaqToggle(faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAndFaqSection;