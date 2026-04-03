import React from 'react';
import BratQeysheygan from '../components/PagesComponets/BratQeysheygan';
import Params3 from '../components/PagesComponets/params3';
import UserSwiper from '../components/PagesComponets/UserSwiper';

const ServicesPage = () => {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Params3 />
      <BratQeysheygan />
      <UserSwiper />
    </main>
  );
};

export default ServicesPage;
