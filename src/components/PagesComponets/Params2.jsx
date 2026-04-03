import React from 'react'
import icon from "../../assets/Icon.png"
import { useParams } from "react-router-dom";

const Params2 = () => {
    const { id } = useParams();
    return (
        <div>
            {id === "sea-transport" && <p>Sea transport haqida ma'lumot</p>}
            {id === "warehousing" && <p>Warehouse haqida ma'lumot</p>}
            {id === "air-freight" && <p>Air freight haqida ma'lumot</p>}
            {id === "project" && <p>Project haqida ma'lumot</p>}
            {id === "local-shipping" && <p>Local shipping haqida ma'lumot</p>}
            {id === "custom" && <p>Custom clearance haqida ma'lumot</p>}
            <div className="max-w-[80%] mx-auto px-6 py-16">

                {/* Hero Image */}
                <div className="relative w-full h-72 rounded overflow-hidden mb-10">
                    <img
                        src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=900&h=400&fit=crop"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Sea Transport Services */}
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl"><img src={icon} alt="" /></span>
                        <h2 className="text-2xl font-bold text-[#1a2340]">Sea Transport Services</h2>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        Duis semper lacus lorem ipsum, aliquam leo quis, porttitor leo. Etiam laoreet dapibus lorem vel porttitor. Nulla semper elit non feugiat tempus pharetra at quam id elit hendrerit semper feugiat id nunc. Morbi quis justo velit consectetur adipiscing elit. Duis semper lacus scelerisque, aliquam leo quis, porttitor leo. Featus luctus ex, pretium efficitur, scepit leo. Pellentesque a libros lift orci faucibus feugiat.
                    </p>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Duis semper lacus lorem ipsum, nec faucibus elit sed accumsan elementum consequat porttitor, porttitor quis dolore interdum lorem, ipsum ullamcorper consequat. Nunc auctor velit diam, duis fermentis, accumsan consequat pharetra aliquam scepit duis aliqua et liber. Pellentesque elementum consequat condimentum elit accumsan, volutpat accumsan lorem fermentis, quis efficiturm nulla veniam, ornare lobortis ex lobortis feugiat. Ut ligula aliquet lorem leo felis dui.
                    </p>
                </div>

                {/* Benefit of Service + Image */}
                <div className="flex gap-10 mb-12">
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-[#1a2340] mb-4">Benefit of Service</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Nulla congue diam vel porttitor. Nulla congue diam vel porttitor. Nulla congue diam vel porttitor aliquam leo quis accumsan elementum consequat porttitor.
                        </p>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-lg">→</span>
                                <p className="text-gray-600 text-sm">Insurance and Compliance service</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-lg">→</span>
                                <p className="text-gray-600 text-sm">Saving Time to Save with faster results</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-lg">→</span>
                                <p className="text-gray-600 text-sm">Automate your business info because</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-gray-400 text-lg">→</span>
                                <p className="text-gray-600 text-sm">Saving Time to Deal with commons supply</p>
                            </div>
                        </div>
                    </div>

                    {/* Video */}
                    <div className="">
                        <iframe width="360" height="315" src="https://www.youtube.com/embed/q5UWVgxt3gk?si=isRqRuzTgEg-X5Nv" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                    </div>
                </div>

                {/* How It Works */}
                <div className="flex gap-10">
                    <div className="">
                        <img
                            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=300&h=300&fit=crop"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold text-[#1a2340] mb-4">How It Works</h2>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">
                            Duis semper lacus lorem ipsum, aliquam leo quis, porttitor leo. Etiam laoreet dapibus lorem vel porttitor. Nulla semper elit non feugiat tempus pharetra at quam porttitor.
                        </p>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Duis semper lacus lorem ipsum, aliquam leo quis, porttitor leo. Etiam laoreet dapibus lorem vel porttitor. Nulla semper elit non feugiat tempus pharetra at quam porttitor.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Params2
