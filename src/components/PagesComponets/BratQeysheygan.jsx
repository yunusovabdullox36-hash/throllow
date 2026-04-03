import React from 'react'
import { FaBoxOpen, FaShieldAlt, FaLeaf } from "react-icons/fa";

const BratQeysheygan = () => {
    return (
        <div>
            <div className="py-16 px-6">
                <div className=" rounded-xl  mx-auto px-10 py-12">

                    <div className="text-center mb-10">
                        <p className="text-[20px]    text-gray-500 mb-2"><span className='text-yellow-400 pl-1 text-2xl'>|</span>Our Goodness</p>
                        <h2 className="text-3xl font-bold text-[#1a2340]">How We Works</h2>
                    </div>

                    <div className="flex gap-10 items-center">

                        <div className="relative">
                            <img
                                src="https://static.vecteezy.com/system/resources/thumbnails/066/508/715/small/a-worker-in-a-hard-hat-and-safety-glasses-smiles-at-the-camera-standing-at-the-factory-close-up-of-his-face-photo.jpg"
                                className="w-[500px]"
                            />
                             <img
                                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=300&h=300&fit=crop"
                                className="absolute top-360 right-200  w-[200px]"
                            /> 
                        </div>

                        <div className="flex-1 space-y-8">

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 shrink-0 bg-yellow-50 border border-yellow-300 rounded-lg flex items-center justify-center">
                                    <FaBoxOpen className="text-yellow-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-[#1a2340] font-bold text-base mb-1">Warehousing Services</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 shrink-0 bg-yellow-50 border border-yellow-300 rounded-lg flex items-center justify-center">
                                    <FaShieldAlt className="text-yellow-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-[#1a2340] font-bold text-base mb-1">Safety & Quality</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 shrink-0 bg-yellow-50 border border-yellow-300 rounded-lg flex items-center justify-center">
                                    <FaLeaf className="text-yellow-400 text-xl" />
                                </div>
                                <div>
                                    <h4 className="text-[#1a2340] font-bold text-base mb-1">Care for Environment</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BratQeysheygan
