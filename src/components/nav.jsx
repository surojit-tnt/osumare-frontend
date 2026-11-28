import React from 'react'
import logo from "../assets/osumare-logo.png"
import { Link } from 'react-router-dom'

const nav = () => {
  return (
    <nav className='fixed left-0 right-0 z-50  h-[108px] w-full pt-[8px] px-[80px] flex justify-between items-center '>
      <Link to={"/"}>
        <img className='w-[172px] h-[100px]' src={logo} alt="Osumare" />
      </Link>

      <button className='border-[1px] py-[10px] px-[24px] gap-[4px] w-[216px] h-[44px] border-[#000C1A] rounded-[32px]' >
        <p className="font-['Inter'] font-bold text-base leading-6 tracking-normal text-center text-[#00001A]">
          Contact us
        </p>
      </button>

    </nav>
  )
}

export default nav
