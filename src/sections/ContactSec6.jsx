import React, { useState } from "react";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-[#FEFEFE] px-5 py-16 sm:px-10 md:py-24 xl:py-[143px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[220px] top-1/2 h-[576px] w-[576px] -translate-y-1/2 rounded-full bg-[#409AFF] opacity-20 blur-[167px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[180px] top-1/2 h-[576px] w-[420px] -translate-y-1/2 rounded-full bg-[#FF725E] opacity-20 blur-[167px]"
      />

      <div className="relative z-10 flex w-full max-w-[904px] flex-col items-center gap-10 lg:gap-16">
        <div className="flex w-full max-w-[752px] flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="font-['Montserrat'] text-2xl font-extrabold leading-tight text-[#000C1A] sm:text-3xl lg:text-[32px] lg:leading-[48px]">
            Connect with Our Digital Marketing Experts
          </h2>
          <p className="font-['Open_Sans'] text-base font-normal leading-relaxed text-[#333333] sm:text-xl lg:text-[24px] lg:leading-[36px]">
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            Let&apos;s Elevate Your Online Presence Together
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col items-center gap-8 rounded-[16px] bg-white px-5 py-7 shadow-[0px_10px_44px_0px_rgba(0,0,0,0.10)] sm:px-10 sm:py-8 lg:px-[56px] lg:py-[32px]"
        >
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <div className="flex w-full flex-col gap-4">
              <div className="flex w-full flex-col gap-3">
                <label
                  htmlFor="name"
                  className="font-['Inter'] text-[16px] font-semibold leading-6 text-[#0F1407]"
                >
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="h-[44px] w-full rounded-[4px] border border-[#C7C7C7] bg-[#FCFCFC] px-3 py-2 font-['Inter'] text-sm text-[#0F1407] placeholder-[#A9B1B8] outline-none focus:border-[#0078FF]"
                />
              </div>

              <div className="flex w-full flex-col gap-3">
                <label
                  htmlFor="phone"
                  className="font-['Inter'] text-[16px] font-semibold leading-6 text-[#0F1407]"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your Number"
                  className="h-[44px] w-full rounded-[4px] border border-[#C7C7C7] bg-[#FCFCFC] px-3 py-2 font-['Inter'] text-sm text-[#0F1407] placeholder-[#A9B1B8] outline-none focus:border-[#0078FF]"
                />
              </div>

              <div className="flex w-full flex-col gap-3">
                <label
                  htmlFor="email"
                  className="font-['Inter'] text-[16px] font-semibold leading-6 text-[#0F1407]"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your Total No of Vehicles:"
                  className="h-[44px] w-full rounded-[4px] border border-[#C7C7C7] bg-[#FCFCFC] px-3 py-2 font-['Inter'] text-sm text-[#0F1407] placeholder-[#A9B1B8] outline-none focus:border-[#0078FF]"
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-3">
              <label
                htmlFor="message"
                className="font-['Inter'] text-[16px] font-semibold leading-6 text-[#0F1407]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your Message."
                className="h-[180px] w-full resize-none rounded-[4px] border border-[#C7C7C7] bg-[#FCFCFC] px-3 py-2 font-['Inter'] text-sm text-[#0F1407] placeholder-[#A9B1B8] outline-none focus:border-[#0078FF] md:h-[235px]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex h-[56px] w-full max-w-[408px] cursor-pointer items-center justify-center rounded-[32px] bg-[#0078FF] px-8 py-[13px] font-['Montserrat'] text-[18px] font-semibold leading-7 text-white transition-colors hover:bg-[#0062D1]"
          >
            Get started
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactFormSection;