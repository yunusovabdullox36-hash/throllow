const Footer = () => {
  return (
    <footer className="mt-8 bg-[#111c55] text-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-3xl font-semibold tracking-tight">TransitFlow</p>
            <p className="max-w-sm text-sm leading-7 text-slate-300">
              TransitFlow oddiy va tushunarli logistika sayti namunasi.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Pages</h3>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p>Home</p>
              <p>About</p>
              <p>Project</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Utility</h3>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <p>Style Guide</p>
              <p>Licenses</p>
              <p>Changelog</p>
              <p>Not Found</p>
            </div>
          </div>
        </div>

        <div className="py-5 text-xs text-slate-400">
          <p>Copyright 2026 TransitFlow</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
