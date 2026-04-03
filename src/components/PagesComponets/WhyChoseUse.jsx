import React from 'react'

const WhyChoseUse = () => {
    return (
        <div>
            <div className="flex gap-6 max-w-5xl mx-auto py-16 px-6">

                {/* Left Image */}
                <div className="w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=500&fit=crop"
                        className="w-full h-full object-cover rounded"
                    />
                </div>

                {/* Right Content */}
                <div className="w-1/2 flex flex-col justify-center">
                    <p className="text-yellow-400 text-sm border-l-4 border-yellow-400 pl-2 mb-3">Best</p>
                    <h2 className="text-3xl font-bold text-[#1a2340] mb-4">Why Choose Us</h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-8">
                        Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition.
                    </p>

                    <div className="grid grid-cols-2 gap-6">

                        <div>
                            <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center mb-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1a2340]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.832-.67 1.61-1.166 2.31" />
                                </svg>
                            </div>
                            <h4 className="text-[#1a2340] font-semibold text-sm mb-2">Our Mission</h4>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking.
                            </p>
                        </div>

                        <div>
                            <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center mb-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#1a2340]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
                                </svg>
                            </div>
                            <h4 className="text-[#1a2340] font-semibold text-sm mb-2">Estimate Shipping</h4>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking.
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default WhyChoseUse
