import React from 'react'
import bgimg from "../assets/Photo (6).png";

const HomeSec1 = () => {
  return (
    <section
      className="w-full h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url("${bgimg}")`,
      }}
      
    >
        <div className="relative w-full h-full flex items-center px-10 md:px-20 text-white py-[200px] left-[120px]">
        <div className="max-w-3xl z-10">
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-yellow-500"></div>
            <span className="uppercase tracking-wider text-sm font-semibold bg-[#E8E8E880] px-3">
              Logistics & Supply Chain Solutions
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Your Gateway <br /> 
            to any Destination <br /> 
            in the World
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
            In augue ligula, feugiat ut nulla consequat. Ut est lacus, molestie in arcu 
            no, iaculis vehicula ipsum. Nunc faucibus, nisl id dapibus finibus, enim 
            diam interdum nulla, sed laoreet risus lectus.
          </p>

          <button className="relative group overflow-hidden bg-yellow-500 text-black font-bold py-4 px-10 text-lg transition-all">
            <span className="relative z-10">Explore More</span>
          </button>
          
        </div>
      </div>
    </section>
        
    
  )
}

export default HomeSec1