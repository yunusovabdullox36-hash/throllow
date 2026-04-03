import React from 'react';

const UsersPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <section className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Users</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          Bu sahifa public holatda qoldirildi. Agar users bo&apos;limi kerak bo&apos;lmasa,
          keyingi bosqichda route bilan birga olib tashlash ham mumkin.
        </p>
      </section>
    </main>
  );
};

export default UsersPage;
