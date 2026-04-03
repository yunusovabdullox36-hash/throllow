import React from 'react';

const LicensesPage = () => {
  return (
    <main className="mx-auto w-full">
      <div className="bg-gray-100  py-12 px-6">
        <div className="max-w-5xl mx-auto">

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Icon & Graphics
            </h2>
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">
              All graphical assets in this template are licensed for personal and commercial use.
              If you'd like to use a specific asset, please check the license below.
            </p>
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">
              The iconography used in this Webflow template are licensed for free personal and commercial use.
              If you'd like to use any specific icon, you can check the licenses and download the images for free on phosphoricons.
            </p>

            <p className="text-gray-800 font-medium">
              Phosphor Icon: <span className="font-normal text-gray-600">Licenses</span>
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Photography
            </h2>
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">
              All images used in this Webflow template are licensed for free personal and commercial use.
              If you'd like to use any specific image, you can check the licenses and download the images for free on Unsplash, Pexels, Pixabay, Freepik.
            </p>

            <p className="text-gray-800 font-medium mb-2">
              Pexels: <span className="font-normal text-gray-600">Licenses</span>
            </p>
            <p className="text-gray-500 text-xs mb-4">
              Image 1, Image 2, Image 3, Image 4, Image 5, Image 6, Image 7, Image 8, Image 9, Image 10...
            </p>

            <p className="text-gray-800 font-medium mb-2">
              Unsplash: <span className="font-normal text-gray-600">Licenses</span>
            </p>
            <p className="text-gray-500 text-xs">
              Image 1, Image 2, Image 3, Image 4, Image 5, Image 6...
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Font
            </h2>
            <p className="text-gray-600 text-sm">
              TransitFlow template uses free licensed Google Fonts, please check Rubik and Krub.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
};

export default LicensesPage;
