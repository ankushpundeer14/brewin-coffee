import React from "react";

const Sectionb = () => {
  return (
    <>
      <style>
        {`
          @keyframes scrollLeft {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: scrollLeft 55s linear infinite;
          }
        `}
      </style>

      <section className="relative w-full min-h-screen bg-[#BB4118] flex flex-col justify-center items-center overflow-hidden px-4 py-12 text-white">
        <div className="absolute  flex items-center pointer-events-none select-none overflow-hidden">
          <div className="flex whitespace-nowrap animate-infinite-scroll w-max translate-y-16">
            <span className="text-[180px] md:text-[250px] font-serif italic text-white/[0.05] tracking-tight pr-8">
              our menu our menu our menu our menu
            </span>
            <span className="text-[180px] md:text-[250px] font-serif italic text-white/[0.05] tracking-tight pr-8">
              our menu our menu our menu our menu
            </span>
            <span className="text-[180px] md:text-[250px] font-serif italic text-white/[0.05] tracking-tight pr-8">
              our menu our menu our menu our menu
            </span>
            <span className="text-[180px] md:text-[250px] font-serif italic text-white/[0.05] tracking-tight pr-8">
              our menu our menu our menu our menu
            </span>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-10 md:gap-6 mt-8">
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="flex flex-col items-start md:items-start space-y-2">
              <div className="flex gap-1.5 mb-1"></div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif tracking-wide leading-none whitespace-nowrap">
                Black Fuel
              </h2>

              <p className="text-white/90 text-sm font-sans font-light leading-snug pt-1 max-w-[210px]">
                Dark, intense &<br />
                unapologetically strong.
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center shrink-0 my-4 md:my-0">
            <div className="w-[220px] h-[280px] md:w-[340px] md:h-[440px] rounded-full overflow-hidden  drop-shadow-2xl relative">
              <img
                src="https://img.magnific.com/free-photo/iced-latte_23-2151961354.jpg?t=st=1787813913~exp=1787817513~hmac=727d3e835e5da1b81b5b8e62618191e914db08f9345af1041d6aa5e2871774ad&w=1060"
                alt="Iced Latte"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
              />
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-start w-full">
            <div className="flex flex-col items-start space-y-2">
              <div className="mb-1"></div>

              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif tracking-wide leading-none whitespace-nowrap">
                After 9
              </h2>

              <p className="text-white/90 text-sm font-sans font-light leading-snug pt-1 max-w-[210px]">
                Quiet latte. For minds with midnight thoughts.
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-16 md:mt-24">
          <button className="px-8 py-2.5 rounded-full border border-white/60 text-white text-xs tracking-[0.2em] font-sans hover:bg-white hover:text-[#BB4118] transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </section>
    </>
  );
};

export default Sectionb;
