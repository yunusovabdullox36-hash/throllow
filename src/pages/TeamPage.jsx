import FourImg from "../components/PagesComponets/FourImg";
import Team from "../components/PagesComponets/Team";
import WhyChoseUse from "../components/PagesComponets/WhyChoseUse";

import React from 'react';

const TeamPage = () => {
  return (
    <main className="mx-auto w-full  px-4 py-8">
      <Team/>
      <WhyChoseUse/>
      <FourImg/>
    </main>
  );
};

export default TeamPage;
