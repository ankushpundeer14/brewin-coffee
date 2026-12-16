import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#f4eee6] text-[#9a331f] font-sans antialiased w-full overflow-hidden flex flex-col">
      <div className="px-6 py-16 md:px-12 lg:px-24 flex flex-col lg:flex-row justify-between gap-16 lg:gap-8 w-full max-w-[1600px] mx-auto">
        <div className="flex flex-col items-start max-w-xl w-full lg:w-1/2">
          <div className="text-xl font-medium tracking-widest mb-10">
            BREWIN
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="w-8 h-[1px] bg-[#9a331f]"></span>
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              Brew Better Days.
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 leading-[1.1] tracking-tight">
            Great coffee <br /> brings people <br />{" "}
            <span className="italic">together.</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed opacity-90 max-w-sm">
            We're more than just coffee. We're a community that believes in
            better mornings, real conversations and a kinder, slower world.
          </p>
        </div>

        <div className="py-6 md:py-12 lg:py-24 flex justify-center items-center my-auto">
          <div className="w-[320px] h-[1px] md:w-[1px] md:h-[320px] bg-[#9a331f]/20" />
        </div>

        <div className="flex flex-col  lg:items-start max-w-md lg:ml-auto w-full pt-2 lg:w-1/2">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-xs font-bold tracking-[0.2em] uppercase">
              Join Our Journey
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif mb-10 leading-snug tracking-tight">
            Get fresh brews, <br /> new drops and stories <br /> from BREWIN.
          </h2>

          <form className="flex w-full flex-col sm:flex-row rounded-[15px] sm:rounded-full border border-[#9a331f] overflow-hidden mb-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="bg-transparent px-6 py-3 outline-none w-full placeholder-[#9a331f]/60 text-sm"
            />
            <button
              type="submit"
              className="bg-[#9a331f] text-[#f4eee6] px-8 py-3 font-medium text-sm transition-opacity hover:opacity-90 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          <p className="text-xs opacity-80 px-4">No spam. Just good coffee.</p>
        </div>
      </div>

      <div className="px-6 md:px-12 lg:px-24 w-full max-w-[1600px] mx-auto">
        <hr className="border-[#9a331f]/20" />
      </div>

      <div className="px-6 py-16 md:px-12 lg:px-24 flex flex-col lg:flex-row gap-12 lg:gap-8 w-full max-w-[1600px] mx-auto justify-between">
        <div className="flex flex-col w-full lg:w-1/4">
          <div className="text-xl font-medium tracking-widest mb-6">BREWIN</div>
          <span className="w-6 h-[1px] bg-[#9a331f] mb-6"></span>
          <p className="text-sm leading-relaxed mb-8 opacity-90 max-w-[200px]">
            Specialty coffee for real people. Roasted with care. Served with
            purpose.
          </p>
          <div className="text-xs font-bold tracking-[0.2em] uppercase">
            Onikanwa, Tokyo
          </div>
        </div>

        <div className="w-full lg:w-3/4 flex flex-col sm:flex-row flex-wrap lg:flex-nowrap justify-between gap-12 sm:gap-6 lg:gap-8">
          <div className="flex flex-col gap-4 w-full sm:w-[calc(50%-1.5rem)] lg:w-1/4">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-2">
              Explore
            </h3>
            <span className="w-6 h-[1px] bg-[#9a331f] mb-2"></span>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Our Menu
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Coffee Beans
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Merchandise
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Wholesale
            </a>
          </div>

          <div className="flex flex-col gap-4 w-full sm:w-[calc(50%-1.5rem)] lg:w-1/4">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-2">
              Company
            </h3>
            <span className="w-6 h-[1px] bg-[#9a331f] mb-2"></span>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Our Story
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Careers
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Sustainability
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Contact
            </a>
          </div>

          <div className="flex flex-col gap-4 w-full sm:w-[calc(50%-1.5rem)] lg:w-1/4">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-2">
              Support
            </h3>
            <span className="w-6 h-[1px] bg-[#9a331f] mb-2"></span>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              FAQs
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Shipping
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Returns
            </a>
            <a
              href="#"
              className="text-sm hover:underline opacity-90 transition-all"
            >
              Help Center
            </a>
          </div>

          <div className="flex flex-col gap-10 w-full sm:w-[calc(50%-1.5rem)] lg:w-1/4">
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-2">
                Follow Us
              </h3>
              <span className="w-6 h-[1px] bg-[#9a331f] mb-2"></span>
              <a
                href="#"
                className="text-sm hover:underline opacity-90 transition-all"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-sm hover:underline opacity-90 transition-all"
              >
                X (Twitter)
              </a>
              <a
                href="#"
                className="text-sm hover:underline opacity-90 transition-all"
              >
                YouTube
              </a>
              <a
                href="#"
                className="text-sm hover:underline opacity-90 transition-all"
              >
                TikTok
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-2">
                Opening Hours
              </h3>
              <span className="w-6 h-[1px] bg-[#9a331f] mb-2"></span>
              <p className="text-sm opacity-90">Mon - Sun | 7 AM - 9 PM</p>
              <p className="text-sm opacity-90">Onikanwa, Tokyo</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center items-end mb-9">
        <h1 className="text-[23vw] font-serif font-bold text-[#9a331f] leading-[0.72] tracking-tighter m-0 p-0 transform translate-y-2">
          BREWIN
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
