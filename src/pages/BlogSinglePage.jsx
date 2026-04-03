import React from 'react';

const BlogSinglePage = () => {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="max-w-5xl mx-auto px-6 py-16 flex gap-10">

        <div className="flex-1">
          <h1 className="text-2xl font-bold text-[#1a2340] mb-4">Your Logistics Solutions</h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam laoreet dapibus diam vel porttitor. Nulla congue, quam vel porttitor. Nulla congue diam vel porttitor. Nulla congue diam vel porttitor. Nulla congue diam.
          </p>

          <blockquote className="border-l-4 border-yellow-400 pl-4 py-2 mb-6">
            <p className="text-[#1a2340] font-medium text-sm italic">
              "Digitalization within transport and logistics means seamless service to our customers, visibility in the supply chain and driving a more efficient business."
            </p>
          </blockquote>

          <h2 className="text-xl font-bold text-[#1a2340] mb-4">Safest Logistics Solutions Provider With Integrity</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Nunc varius lorem consequat, adipiscing ante porttitor. Etiam laoreet dapibus diam vel porttitor. Nulla congue quam vel. Duis semper lacus semper, adipiscing ante porttitor. Etiam laoreet dapibus diam vel porttitor. Nulla congue diam.
          </p>

          <img
            src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=700&h=400&fit=crop"
            className="w-full h-64 object-cover rounded mb-2"
          />
          <p className="text-gray-400 text-xs mb-6">For Cargo Only</p>

          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam laoreet dapibus diam vel porttitor. Nulla congue diam vel porttitor. Nulla congue diam vel porttitor.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Duis semper lacus semper, adipiscing ante porttitor. Etiam laoreet dapibus. Nulla congue diam vel porttitor. Nulla congue diam.
          </p>

          <p className="text-gray-400 text-xs">Category: Shipping</p>
        </div>

        <div className="w-64 shrink-0">

          <div className="mb-8">
            <h3 className="text-[#1a2340] font-bold text-base mb-4">Categories</h3>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <p className="text-gray-600 text-sm">Shipping</p>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">15</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <p className="text-gray-600 text-sm">Abroad</p>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">08</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <p className="text-gray-600 text-sm">Transport</p>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">05</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <p className="text-gray-600 text-sm">Warehouse</p>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">02</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <p className="text-gray-600 text-sm">Transport Industries</p>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">09</span>
            </div>
          </div>

          <div className="bg-gray-100 rounded p-5 mb-8">
            <h3 className="text-[#1a2340] font-bold text-base mb-3">How can we help you?</h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-4">
              Etiam laoreet dapibus diam vel porttitor. Nulla congue diam vel porttitor. Nulla congue diam.
            </p>
            <button className="bg-yellow-400 text-[#1a2340] font-semibold text-sm px-5 py-2 rounded hover:bg-yellow-300 transition">
              Contact
            </button>
          </div>

          <div className="border border-gray-200 rounded p-5 bg-[#1a2340] text-white">
            <h3 className=" font-bold text-base mb-4"><spa className="text-yellow-400 txet-2xl pr-1">|</spa>Get in Touch</h3>
            <p className=" text-xs mb-1">Need Help?</p>
            <p className=" font-semibold text-sm mb-4">(15) 113 365 489</p>
            <p className=" text-xs mb-1">Email</p>
            <p className=" text-sm">contact@logistics.com</p>
          </div>

        </div>
      </div>
    </main>
  );
};

export default BlogSinglePage;
