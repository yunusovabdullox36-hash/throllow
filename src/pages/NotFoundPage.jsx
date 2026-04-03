import React from 'react';

import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <main className="mx-auto flex w-full justify-center flex-1 items-center ">
    <section className="w-full text-center flex justify-center items-center gap-6 flex-col">
      <h1 className='text-center text-[400px] font-bold font-mono'>4<span className='text-yellow-500'>0</span>4</h1>
      <h2 className='font-bold text-[50px]'>Oops! Page not found.</h2>
      <p>Let’s get you to where you need to be.</p>
      <Link to="/" className="bg-yellow-600 text-center px-8 py-3 font-medium ">
        Back to home
      </Link>
    </section>
  </main>
);

export default NotFoundPage;
