import React from "react";
import logo from "../assets/Logo (4).png";
import { FaFacebook, FaInstagram, FaRegClock, FaTwitter } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { IoCallOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="relative group">
      <div className="bg-[#091242]">
        <div className="container w-[85%] mx-auto">
          <div className="flex justify-between items-center py-6">
            <img src={logo} alt="Logo" />

            <ul className="flex items-center gap-6">
              <li className="flex items-center gap-2">
                <button className="w-[63px] h-[63px] bg-[#111C55] text-[#F6B426] flex items-center justify-center rounded-full">
                  <FaRegClock />
                </button>
                <div className="text-white">
                  <p>Mon - Sat 9.00 - 18.00</p>
                  <p>Sunday Closed</p>
                </div>
              </li>

              <li className="flex items-center gap-2">
                <button className="w-[63px] h-[63px] bg-[#111C55] text-[#F6B426] flex items-center justify-center rounded-full">
                  <MdOutlineEmail />
                </button>
                <div className="text-white">
                  <p>Email</p>
                  <p>contact@logistics.com</p>
                </div>
              </li>

              <li className="flex items-center gap-2">
                <button className="w-[63px] h-[63px] bg-[#111C55] text-[#F6B426] flex items-center justify-center rounded-full">
                  <IoCallOutline />
                </button>
                <div className="text-white">
                  <p>Call Us</p>
                  <p>(00) 112 365 489</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute left-0 top-full w-full opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-500 delay-200 z-20">
        <div className="bg-[#09124280] backdrop-blur-sm text-white">
          <div className="container w-[85%] mx-auto flex justify-between items-center py-4">
            <ul className="flex gap-8 items-center text-white">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/projects">Project</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4 px-6 text-white">
                <FaInstagram />
                <FaFacebook />
                <FaTwitter />
              </div>

              <div className="bg-white flex items-center px-8 py-3 rounded-md">
                <button className="h-full flex items-center text-black font-semibold">
                  Request Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;