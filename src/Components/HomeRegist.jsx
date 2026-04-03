import React, { useState } from "react";
import { FaRegClock } from "react-icons/fa";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import Clientlogo from "../assets/Client Logo.png";

const HomeRegist = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

 const HandClick = () => {
  if (!name || !phone || !email || !city || !message) {
    alert("Заполни все поля");
    return;
  }

  alert("Thanks for your subscribe");
};


  return (
    <div>
      <section className="bg-[#091242] py-30">
        <div className="wrapper">
          <div className="container w-[75%] mx-auto">
            <div className="warpofwrappwr flex items-center justify-between">
              
              <div className="left">
                <div className="max-w-3xl z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-6 bg-yellow-500"></div>
                    <span className="uppercase tracking-wider text-sm font-semibold bg-[#E8E8E880] px-3 text-white">
                      Contract
                    </span>
                  </div>

                  <h2 className="text-5xl md:text-4xl font-bold leading-tight mb-8 text-white">
                    Get in touch with us
                  </h2>

                  <p className="w-85 text-gray-200 mb-10 max-w-xl leading-relaxed">
                    Leverage agile frameworks to provide a robust synopsis for
                    strategy foster collaborative thinking to further the
                    overall value.
                  </p>

                  <ul className="flex flex-col items-start gap-6">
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

              <div className="right">
                <div className="four grid grid-cols-2 gap-5">
                  <input className="w-[365px] h-[60px] px-6 text-white border-2 border-[#4E5683]" placeholder="Your Name*" onChange={(e) => setName(e.target.value)} />
                  <input className="w-[365px] h-[60px] px-6 text-white border-2 border-[#4E5683]" placeholder="Phone Number*" onChange={(e) => setPhone(e.target.value)} />
                  <input className="w-[365px] h-[60px] px-6 text-white border-2 border-[#4E5683]" placeholder="Email*" onChange={(e) => setEmail(e.target.value)} />
                  <input className="w-[365px] h-[60px] px-6 text-white border-2 border-[#4E5683]" placeholder="City*" onChange={(e) => setCity(e.target.value)} />
                </div>

                <input className="w-full pb-[150px] pt-[10px] mt-6 px-6 text-white border-2 border-[#4E5683]" placeholder="Your Massege" onChange={(e) => setMessage(e.target.value)} />

                <button
                  className="w-60 h-20 bg-[#FFDA56] text-black mt-5"
                  onClick={HandClick}
                >
                  Submit Massege
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center pt-20">
              <img className="w-[100%]" src={Clientlogo} alt="" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeRegist;