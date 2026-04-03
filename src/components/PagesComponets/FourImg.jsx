import React from 'react'

const FourImg = () => {
    return (
        <div>
            <div className=" mx-auto mt-16 grid grid-cols-4 border border-gray-700">
                <div className="border-r border-gray-700 p-6 flex items-center justify-center">
                    <img src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=200&h=120&fit=crop" className="w-full h-20 object-cover" />
                </div>
                <div className="border-r border-gray-700 p-6 flex items-center justify-center">
                    <p className="font-bold text-xl tracking-widest text-gray-800">NORTO</p>
                </div>
                <div className="border-r border-gray-700 p-6 flex items-center justify-center text-center">
                    <p className="text-xs tracking-widest text-gray-600 font-semibold">POINTS<br />ONE ═</p>
                </div>
                <div className="p-6 flex items-center justify-center text-center">
                    <p className="text-xs tracking-widest text-gray-600 font-semibold">OUT OF THE<br />BARD ■ BOX</p>
                </div>
            </div>
        </div>
    )
}

export default FourImg
