import React from "react";
import bgimg from "../assets/Background.jpg";
import img from "../assets/Images.png";

import { TbTruckDelivery } from "react-icons/tb";
import { CiMoneyBill } from "react-icons/ci";

const HomeSec3 = () => {
  return (
    <div className="relative w-full">
      <img src={bgimg} alt="" className="w-full h-[600px] object-cover" />

      <div className="container mx-auto w-[85%] relative -mt-20 z-10 ">
        <div className="w-[1200px] flex  items-start gap-5 bg-white p-10  shadow-xl ml-40 ">
          <div className="w-[500px] flex flex-col gap-6">
            <div className="flex items-center gap-3 ">
              <div className="w-1 h-6 bg-yellow-500"></div>
              <span className="uppercase tracking-wider text-sm font-semibold bg-[#E8E8E880] px-3">
                Why us
              </span>
            </div>
            <h2 className="font-bold text-4xl text-[#1C1F35]">
              We provide full range global logistics solution
            </h2>
            <p className="text-[#666C89]">
              Leverage agile frameworks to provide a robust synopsis for
              strategy, foster collaborative thinking to further the overall
              value proposition.
              <br />
              <br />
              Organically grow the holistic world view of disruptive innovation
              via workplace diversity and empowerment.
            </p>
            <ul className="flex flex-col items-start gap-5">
              <li className="flex items-center gap-2">
                <button className="w-[53px] h-[53px] bg-[#FFDA56] text-[#1C1F35] flex items-center justify-center rounded-full">
                  <TbTruckDelivery />
                </button>
                <div>
                  <p className="text-black text-2xl">Delivery on Time</p>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <button className="w-[53px] h-[53px] bg-[#FFDA56] text-[#1C1F35] flex items-center justify-center rounded-full">
                  <CiMoneyBill />
                </button>
                <div>
                  <p className="text-black text-2xl">Optimized Travel Cost</p>
                </div>
              </li>
            </ul>
          </div>
          <img src={img} alt="" />
        </div>
        <div className="div pt-25 flex justify-center">
          <div className="flex items-center gap-2 border-t border-r border-b border-[#D4D4D4] w-[500px] p-2">
            <h2 className="text-[50px] font-bold">1294</h2>
            <p className="text-2xl">Delivered Packages</p>
          </div>
           <div className="flex items-center gap-2 border-t border-l border-b border-[#D4D4D4] w-[500px] p-2">
            <h2 className="text-[50px] font-bold">3594</h2>
            <p className="text-2xl">Satisfied Clients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSec3;
