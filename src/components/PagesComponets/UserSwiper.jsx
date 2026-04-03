import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

const UserSwiper = () => {
    return (
        <div>
            <div className="max-w-[80%] mx-auto px-6 py-12">

                <p className=" text-sm font-medium mb-2  pl-3">
                    <span className='text-yellow-400'>|</span>Testimonial
                </p>

                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-[#1a2340]">What Our Customer Say</h2>
                    <div className="flex gap-2">
                        <button className="swiper-btn-prev w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition">←</button>
                        <button className="swiper-btn-next w-10 h-10 rounded-full bg-[#1a2340] flex items-center justify-center text-white hover:opacity-90 transition">→</button>
                    </div>
                </div>

                <Swiper
                    modules={[Navigation]}
                    navigation={{ prevEl: ".swiper-btn-prev", nextEl: ".swiper-btn-next" }}
                    slidesPerView={2}
                    spaceBetween={24}
                    breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 } }}
                >

                    <SwiperSlide className="w-40">
                        <div className="bg-gray-100 p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold text-[#1a2340]">Kathleen Smith</p>
                                        <p className="text-sm text-gray-500">Fuel Company</p>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-lg">"</div>
                            </div>
                            <p className="text-sm italic text-gray-500 leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.
                            </p>
                            <div className="flex gap-1 mt-4 text-yellow-400 text-xl">★ ★ ★ ★ ★</div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className="w-40">
                        <div className="bg-[#1a2340] p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold text-white">John Martin</p>
                                        <p className="text-sm text-gray-300">Restoration Company</p>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-lg">"</div>
                            </div>
                            <p className="text-sm italic text-gray-300 leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.
                            </p>
                            <div className="flex gap-1 mt-4 text-yellow-400 text-xl">★ ★ ★ ★ ★</div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className="w-40">
                        <div className="bg-gray-100 p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <img src="https://randomuser.me/api/portraits/women/68.jpg" className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold text-[#1a2340]">Sarah Johnson</p>
                                        <p className="text-sm text-gray-500">Tech Solutions</p>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-lg">"</div>
                            </div>
                            <p className="text-sm italic text-gray-500 leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.
                            </p>
                            <div className="flex gap-1 mt-4 text-yellow-400 text-xl">★ ★ ★ ★ ★</div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide className="w-40">
                        <div className="bg-gray-100 p-8">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <img src="https://randomuser.me/api/portraits/men/75.jpg" className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold text-[#1a2340]">Michael Brown</p>
                                        <p className="text-sm text-gray-500">Creative Agency</p>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-lg">"</div>
                            </div>
                            <p className="text-sm italic text-gray-500 leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. Organically grow the holistic world view of disruptive innovation via workplace diversity and empowerment.
                            </p>
                            <div className="flex gap-1 mt-4 text-yellow-400 text-xl">★ ★ ★ ★ ★</div>
                        </div>
                    </SwiperSlide>

                </Swiper>
            </div>
        </div>
    )
}

export default UserSwiper
