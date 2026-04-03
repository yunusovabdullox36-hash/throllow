import Contac from "../components/PagesComponets/Contac";
import FourImg from "../components/PagesComponets/FourImg";
import HumanGUy from "../components/PagesComponets/HumanGUy";

import React from 'react';

const ContactPage = () => {
  return (
    <main className="mx-auto w-full  px-4 py-8 max-w-[80%]">
      <Contac/>
      <FourImg/>
      <HumanGUy/>
      
    </main>
  );
};

export default ContactPage;
