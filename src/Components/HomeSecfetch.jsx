import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../Store/dataSlice";

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="#FDAF3B">
    <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.44.91-5.32L2.27 6.62l5.34-.78L10 1z" />
  </svg>
);

const QuoteIcon = () => (
  <div className="w-10 h-10 rounded-full bg-[#FDAF3B] flex items-center justify-center flex-shrink-0 ml-auto">
    <span className="text-[#1C1F35] text-2xl font-bold leading-none mt-1">"</span>
  </div>
);

export default function HomeSecfetch() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.data);
  const [active, setActive] = useState(0);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  useEffect(() => {
    if (!data || data.length === 0) return;
    intervalRef.current = setInterval(() => handleNext(), 5000);
    return () => clearInterval(intervalRef.current);
  }, [data, active]);

  const goTo = (index) => {
    setFade(false);
    setTimeout(() => {
      setActive(index);
      setFade(true);
    }, 250);
    clearInterval(intervalRef.current);
  };

  const handlePrev = () => {
    const prev = active === 0 ? (data?.length ?? 1) - 1 : active - 1;
    goTo(prev);
  };

  const handleNext = () => {
    const next = (active + 1) % (data?.length ?? 1);
    goTo(next);
  };

  const leftItem = data ? data[(active - 1 + data.length) % data.length] : null;
  const rightItem = data ? data[active] : null;

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-[#FDAF3B] rounded-full animate-spin" />
        <p className="text-gray-400 text-sm">Loading testimonials…</p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-red-400">Error: {error}</p>
      </div>
    );

  return (
   <section className="relative overflow-hidden bg-[#f7f8fc] px-6 md:px-16 py-20 mt-10">
  <div className="flex justify-center">
    <div className="wrrap flex flex-col justify-center items-center max-w-4xl w-full">

      <div className="flex flex-col md:flex-row items-center justify-between mb-12 w-full">
        <div className="text-center md:text-left mb-6 md:mb-0">
          <span className="block text-xs font-bold tracking-widest uppercase text-[#FDAF3B] border-l-[3px] border-[#FDAF3B] pl-3 mb-3">
            Testimonial
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1F35] leading-tight font-serif">
            What Our Customers Say
          </h2>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full border-2 border-gray-300 text-[#1C1F35] flex items-center justify-center hover:border-[#1C1F35] transition-colors duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 14L6 9l5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full border-2 border-gray-300 text-[#1C1F35] flex items-center justify-center hover:border-[#1C1F35] transition-colors duration-200"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full justify-center transition-opacity duration-300"
        style={{ opacity: fade ? 1 : 0 }}
      >
        {leftItem && (
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={leftItem.avatar}
                alt={leftItem.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 flex-shrink-0"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(leftItem.name)}&background=e2e8f0&color=1C1F35`;
                }}
              />
              <div>
                <p className="font-semibold text-[#1C1F35] text-base leading-tight">{leftItem.name}</p>
                <p className="text-sm text-gray-400 mt-0.5">{leftItem.company}</p>
              </div>
              <QuoteIcon />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed italic mb-6">{leftItem.text}</p>
            <div className="flex gap-1">
              {Array.from({ length: leftItem.rating || 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
          </div>
        )}

        {rightItem && (
          <div className="bg-[#1C1F35] rounded-2xl p-8 shadow-2xl shadow-[#1C1F35]/30">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={rightItem.avatar}
                alt={rightItem.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-white/20 flex-shrink-0"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(rightItem.name)}&background=3d4166&color=ffffff`;
                }}
              />
              <div>
                <p className="font-semibold text-white text-base leading-tight">{rightItem.name}</p>
                <p className="text-sm text-[#9fa8c7] mt-0.5">{rightItem.company}</p>
              </div>
              <QuoteIcon />
            </div>
            <p className="text-[#c8ceea] text-sm leading-relaxed italic mb-6">{rightItem.text}</p>
            <div className="flex gap-1">
              {Array.from({ length: rightItem.rating || 5 }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 mt-8">
        {data?.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{ transition: "width 0.3s" }}
            className={`h-2 rounded-full ${
              i === active
                ? "w-7 bg-[#1C1F35]"
                : "w-2 bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

    </div>
  </div>
</section>
  );
}