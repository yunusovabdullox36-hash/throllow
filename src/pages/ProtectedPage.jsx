import React from 'react';

const ProtectedPage = () => {
  return (
    <div className="w-full flex justify-center items-center py-16 bg-gray-200">
      <div className="bg-[#0b1445] w-[700px] h-[220px] rounded-sm flex flex-col justify-center items-center gap-6">
        <h2 className="text-white text-2xl font-semibold">
          Enter Password
        </h2>
        <div className="flex items-center">
          <input
            type="password"
            placeholder="Enter Your Password"
            className="px-4 py-2 w-[260px] bg-transparent border border-gray-500 text-white placeholder-gray-400 outline-none"
          />
          <button className="bg-yellow-400 px-6 py-2 font-medium ml-3 hover:bg-yellow-500 transition">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProtectedPage;
