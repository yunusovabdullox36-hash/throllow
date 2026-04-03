import React from 'react';

const SettingsPage = () => {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
      <section className="w-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          Bu bo&apos;lim ham auth&apos;siz ishlaydi. Public sayt uchun kerak bo&apos;lmasa, uni ham
          keyin bemalol olib tashlaymiz.
        </p>
      </section>
    </main>
  );
};

export default SettingsPage;
