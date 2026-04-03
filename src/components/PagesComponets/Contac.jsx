import React from 'react'
import { FaEnvelope, FaPhoneAlt, FaClock } from "react-icons/fa";

const Contac = () => {
    return (
        <div className='flex justify-center items-center'>
            <div className="bg-[#111c55] py-16 w-[954px]">
                <div className="max-w-xl mx-auto text-center">

                    <p className=" text-sm pl-2  text-white mb-4"><span className='text-yellow-400'>|</span> Contact</p>
                    <h2 className="text-3xl font-bold text-white mb-3">Get in touch with us</h2>
                    <p className="text-gray-400 text-sm mb-10">
                        Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value.
                    </p>

                    <div className="flex justify-center gap-12 mb-10">

                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full border border-blue-400 flex items-center justify-center text-blue-300 text-xl">
                                <FaEnvelope />
                            </div>
                            <p className="text-gray-300 text-xs">
                                Contact@logistics.com
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full border border-blue-400 flex items-center justify-center text-blue-300 text-xl">
                                <FaPhoneAlt />
                            </div>
                            <p className="text-gray-300 text-xs">
                                (20) 113 360 489
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full border border-blue-400 flex items-center justify-center text-blue-300 text-xl">
                                <FaClock />
                            </div>
                            <p className="text-gray-300 text-xs text-center">
                                Mon - Sat 9.00 - 18.00
                                <br />
                                Sunday Closed
                            </p>
                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <input type="text" placeholder="Your name*" className="bg-transparent border  text-white placeholder-gray-500 text-sm px-4 py-3 rounded outline-none focus:border-yellow-400" />
                        <input type="email" placeholder="Email*" className="bg-transparent border  text-white placeholder-gray-500 text-sm px-4 py-3 rounded outline-none focus:border-yellow-400" />
                        <input type="text" placeholder="Phone Number*" className="bg-transparent border  text-white placeholder-gray-500 text-sm px-4 py-3 rounded outline-none focus:border-yellow-400" />
                        <input type="text" placeholder="City*" className="bg-transparent border  text-white placeholder-gray-500 text-sm px-4 py-3 rounded outline-none focus:border-yellow-400" />
                    </div>
                    <textarea placeholder="Your Message" rows={4} className="w-full bg-transparent border  text-white placeholder-gray-500 text-sm px-4 py-3 rounded outline-none focus:border-yellow-400 mb-6 resize-none" />

                    <button className="bg-yellow-400 text-[#1a2340] font-semibold text-sm px-8 py-3 rounded hover:bg-yellow-300 transition">
                        Submit Message
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Contac
