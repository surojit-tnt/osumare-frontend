import React from "react";
import Logo from '../assets/footer/brand.png'
import Call from '../assets/footer/call.png'
import Msg from '../assets/footer/msg.png'
import Fac from '../assets/footer/f.png'
import X from '../assets/footer/x.png'
import YT from '../assets/footer/y.png'
import Ig from '../assets/footer/ig.png'
import Pin from '../assets/footer/pin.png'
import Wh from '../assets/footer/w.png'



const handleNavClick = (e, link) => {
  if (link.label === "Home") {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
};




const menuLinks = [
  { label: "Home", href: {handleNavClick} },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Career", href: "#career" },
];

const socialLinks = [
  { id: 1, name: "X", icon: X, href: "#" },
  { id: 2, name: "Facebook", icon: Fac, href: "#" },
  { id: 3, name: "YouTube", icon: YT, href: "#" },
  { id: 4, name: "Pinterest", icon: Pin, href: "#" },
  { id: 5, name: "WhatsApp", icon: Wh, href: "#" },
  { id: 6, name: "Instagram", icon: Ig, href: "#" },
];






const FooterSection = () => {
  const logoSrc = Logo;
  const mailIconSrc = Msg;
  const phoneIconSrc = Call;







  return (
    <section className="flex w-full justify-center bg-white px-5 py-10 sm:px-10 xl:px-20">
      <div className="flex w-full max-w-[1280px] flex-col items-center gap-8">
        <div className="flex w-full flex-col justify-between gap-12 rounded-[32px] bg-gradient-to-b from-[#006FED]/10 to-[#B2D6FF]/20 px-6 py-10 backdrop-blur-[250px] sm:px-10 sm:py-14 lg:min-h-[657px] lg:flex-row lg:px-[43px] lg:py-[56px]">
          <div className="flex w-full max-w-[365px] flex-col gap-8 lg:gap-10">
            <div className="flex flex-col gap-4">
              <img
                src={logoSrc}
                alt="Osumare"
                className="h-[72px] w-auto self-start object-contain"
              />
              <p className="font-['Open_Sans'] text-[16px] font-normal leading-6 text-[#333333]">
                The best digital marketing agency in Pune with a proven track
                record of consistently delivering quality service.
              </p>
            </div>

            <div className="flex max-w-[196px] flex-col gap-2">
              <h3 className="font-['Montserrat'] text-[18px] font-bold leading-[27px] tracking-[0.3px] text-[#000C1A]">
                Address
              </h3>
              <p className="font-['Open_Sans'] text-[16px] font-normal leading-6 text-[#333333]">
                Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi,
                Pune-14, Maharastra, India.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:gap-6">
              <h3 className="font-['Inter'] text-[24px] font-bold leading-9 text-[#000C1A]">
                Contacts
              </h3>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:hello@osumare.in"
                  className="flex items-center gap-2 font-['Open_Sans'] text-[16px] font-normal leading-6 text-[#333333] transition-colors hover:text-[#0078FF]"
                >
                  <img
                    src={mailIconSrc}
                    alt="Email"
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                  <span>hello@osumare.in</span>
                </a>
                <a
                  href="tel:+918459876226"
                  className="flex items-center gap-2 font-['Open_Sans'] text-[16px] font-normal leading-6 text-[#333333] transition-colors hover:text-[#0078FF]"
                >
                  <img
                    src={phoneIconSrc}
                    alt="Phone"
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                  <span>+91 8459 8762 26</span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:gap-8">
            <h3 className="font-['Montserrat'] text-[24px] font-bold leading-[48px] text-[#000C1A]">
              Menu
            </h3>
            <ul className="flex flex-col gap-4">
              {menuLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-['Montserrat'] text-[16px] font-medium leading-6 text-[#333333] transition-colors hover:text-[#0078FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-full max-w-[280px] flex-col gap-6">
            <h3 className="font-['Montserrat'] text-[24px] font-bold leading-[48px] text-[#000C1A]">
              Social
            </h3>
            <div className="grid w-fit grid-cols-4 gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-[40px] w-[40px] items-center justify-center rounded-[32px] bg-white shadow-sm transition-transform hover:scale-105"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="h-5 w-5 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center font-['Montserrat'] text-[16px] font-medium leading-6 tracking-[0.3px] text-[#000C1A]">
          © 2023 Osumare. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default FooterSection;