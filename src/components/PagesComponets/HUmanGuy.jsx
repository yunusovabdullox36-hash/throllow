import React from 'react'
import { FaPhoneAlt, FaChevronDown, FaChevronRight } from "react-icons/fa";

const HumanGUy = () => {
    return (
        <div>
            <div className='flex justify-center items-center gap-33'>
                <div className="bg-gray-200 p-16 px-6 max-w-xl">

                    <p className="text-sm border-l-4 border-yellow-400 pl-2 text-gray-500 mb-4">FAQ</p>
                    <h2 className="text-4xl font-bold text-[#1a2340] mb-10">Frequently Asked Questions</h2>

                    <div className="mb-6">
                        <p className="text-[#1a2340] font-medium mb-2">How can I pay for your logistics services?</p>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive.
                        </p>
                    </div>

                    <div className="mb-6">
                        <p className="text-[#1a2340] font-medium">What payment methods are supported?</p>
                    </div>

                    <div className="mb-6">
                        <p className="text-[#1a2340] font-medium">What options for logistics plans are available?</p>
                    </div>

                    <div className="mb-6">
                        <p className="text-[#1a2340] font-medium">Can i specify a delivery date when ordering?</p>
                    </div>

                </div>
                <div>
                    <img src="https://media.istockphoto.com/id/1459634812/photo/metalworking-industry-milling-or-lathe-machine-operator-in-his-40s.jpg?s=612x612&w=0&k=20&c=AXxtnJ7xUVP-dEe1S5qtfUkkIrfXwGMobqV62jFtpSs=" alt="" />
                </div>
            </div>
            <div className="bg-[#1a2340] p-4 w-[348px] relative bottom-90 left-150">
                <p className="text-yellow-400 text-xs border-l-2 border-yellow-400 pl-2 mb-3">
                    Let's Talk
                </p>

                <h3 className="text-white font-bold text-lg mb-4">
                    You Need Any Help? Get Free Consultation
                </h3>

                <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-full border border-blue-500 flex items-center justify-center text-blue-300 text-sm">
                        <FaPhoneAlt />
                    </div>

                    <div>
                        <p className="text-gray-400 text-xs">
                            Have Any Questions
                        </p>

                        <p className="text-white text-sm font-medium">
                            (00) 112 365 489
                        </p>
                    </div>
                </div>

                <button className="bg-yellow-400 text-[#1a2340] font-semibold text-sm px-6 py-2 rounded hover:bg-yellow-300 transition">
                    Contact Us
                </button>
            </div>
        </div>
    )
}

export default HumanGUy

