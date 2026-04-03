import { FiClock, FiMail, FiPhoneCall } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/Logo.png'

const Header = () => {
  const heroSlide = {
    label: 'Project',
    title: 'Heavy Equipment Transport',
    image:
      'https://media.istockphoto.com/id/2151678841/photo/close-up-of-excavator-at-construction-site-backhoe-digging-soil-for-earthwork-and.jpg?s=612x612&w=0&k=20&c=gycOsm3xkGpa_1MdY6fPDlA_-RMnf0PtsT_l9LzU0Xk=',
  };
  const navigate = useNavigate();

  const handlePageChange = (event) => {
    navigate(event.target.value);
  };

  return (
    <header className="w-full bg-[#111c55] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-6 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" />
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#1a286f] text-[#ffb629]">
                <FiClock />
              </span>
              <div className="leading-5">
                <p>Mon - Sat 9.00 - 18.00</p>
                <p>Sunday Closed</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#1a286f] text-[#ffb629]">
                <FiMail />
              </span>
              <div className="leading-5">
                <p>Email</p>
                <p>contact@logistics.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#1a286f] text-[#ffb629]">
                <FiPhoneCall />
              </span>
              <div className="leading-5">
                <p>Call Us</p>
                <p>(00) 112 365 489</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0f2453]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <nav className="flex flex-wrap items-center gap-6 py-4 text-sm font-medium">
            <Link to="/" className="flex items-center gap-6 text-white/90 transition hover:text-[#ffb629]">
              <span>Home</span>
              <span className="text-white/20">|</span>
            </Link>
            <Link to="/about" className="flex items-center gap-6 text-white/90 transition hover:text-[#ffb629]">
              <span>About</span>
              <span className="text-white/20">|</span>
            </Link>
            <div className="flex items-center gap-6">
              <select
                defaultValue=""
                onChange={handlePageChange}
                className="bg-transparent text-white/90 outline-none"
              >
                <option value="" disabled className="text-slate-900">
                  Pages
                </option>
                <option value="/style-guide" className="text-slate-900">Style Guide</option>
                <option value="/" className="text-slate-900">Home</option>
                <option value="/about" className="text-slate-900">About</option>
                <option value="/services" className="text-slate-900">Services</option>
                <option value="/project" className="text-slate-900">Project</option>
                <option value="/blog" className="text-slate-900">Blog</option>
                <option value="/blog-single" className="text-slate-900">Blog Single</option>
                <option value="/team" className="text-slate-900">Team</option>
                <option value="/contact" className="text-slate-900">Contact</option>
                <option value="/pricing" className="text-slate-900">Pricing</option>
                <option value="/changelog" className="text-slate-900">Changelog</option>
                <option value="/licenses" className="text-slate-900">Licenses</option>
                <option value="/protected" className="text-slate-900">Protected</option>
              </select>
              <span className="text-white/20">|</span>
            </div>
            <Link to="/project" className="flex items-center gap-6 text-white/90 transition hover:text-[#ffb629]">
              <span>Project</span>
              <span className="text-white/20">|</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-6 text-white/90 transition hover:text-[#ffb629]">
              <span>Contact</span>
            </Link>
          </nav>

          <Link to="/contact" className="inline-flex min-h-16 items-center bg-white px-7 text-sm font-semibold text-slate-900">
            Request Quote
          </Link>
        </div>
      </div>

      <div className="w-full border-t border-white/10 bg-[#0f2453]">
        <div className="w-full overflow-hidden shadow-[0_24px_60px_rgba(15,36,83,0.22)]">
          <div className="relative h-[220px] w-full sm:h-[250px] lg:h-[280px]">
            <img src={heroSlide.image} alt={heroSlide.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,34,79,0.92)_0%,rgba(10,34,79,0.78)_38%,rgba(10,34,79,0.18)_100%)]" />
            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                <div className="max-w-md">
                  <p className="inline-flex border-l-4 border-[#ffb629] bg-[#1b2f63]/70 px-3 py-1 text-[11px] font-medium text-white/90">
                    {heroSlide.label}
                  </p>
                  <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                    {heroSlide.title}
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
