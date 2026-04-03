import React from 'react';
import FourImg from '../components/PagesComponets/FourImg';
import HumanGUy from '../components/PagesComponets/HUmanGuy';
import Dollor from '../components/PagesComponets/Dollor';
import UserSwiper from '../components/PagesComponets/UserSwiper';
import Team from '../components/PagesComponets/Team';
import Params3 from '../components/PagesComponets/params3';
import BratQeysheygan from '../components/PagesComponets/BratQeysheygan';

const AboutPage = () => {
  return (
    <main className="mx-auto w-full max-w-[80%] px-4 py-8">
      <BratQeysheygan/>
      <Params3/>
      <div className='h-[500px] overflow-hidden'>
        <Team/>
      </div>
      <UserSwiper/>
      <Dollor/>
      <HumanGUy/>
      <FourImg/>
    </main>
  );
};

export default AboutPage;
