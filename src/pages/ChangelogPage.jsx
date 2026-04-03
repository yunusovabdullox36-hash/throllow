import React from 'react';

const ChangelogPage = () => {
  return (
    <main className="mx-auto w-full px-4 py-8 ">
      <div className="w-full flex justify-center items-center py-16">
        <div className="bg-[#0b1445] w-[700px] h-[220px] flex justify-center items-center gap-6">
          <h2 className="text-white text-3xl font-bold">
            Version 01
          </h2>
          <div className="bg-gray-600 py-2 px-3 text-white">
            <p>Initial TransitFlow Webflow Template Release</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ChangelogPage;
