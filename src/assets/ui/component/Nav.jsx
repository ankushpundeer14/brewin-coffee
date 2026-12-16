import React, { forwardRef, useState } from "react";
import { MorphIcon } from "morphicons/react";
import { Menu, X } from "lucide";

let Nav = forwardRef((props, ref) => {
  let [isOpen, setIsOpen] = useState(false);

  let navFirst = ["Beans", "Shop", "Our Menu", "Testimonials"];
  let navSecond = ["Carriers", "Contact Us"];
  let mobileItems = [...navFirst, ...navSecond];

  let closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      ref={ref}
      className="absolute top-0 left-0 w-full z-50 opacity-0 pointer-events-none transition-opacity duration-300"
    >
      
      <nav className="hidden md:flex w-full h-24 px-12 py-5 items-center justify-between text-white font-sans text-sm tracking-wide">
        <div className="flex gap-8 items-center flex-1">
          {navFirst.map((link, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-amber-200 transition-colors capitalize pointer-events-auto"
            >
              {link}
            </a>
          ))}
        </div>

        
        <div className="w-[113px] shrink-0" />

        <div className="flex gap-8 items-center justify-end flex-1">
          {navSecond.map((link, index) => (
            <a
              key={index}
              href="#"
              className="hover:text-amber-200 transition-colors capitalize pointer-events-auto"
            >
              {link}
            </a>
          ))}
          <span className="text-white/40">|</span>
          <span className="text-white/80 pointer-events-auto">
            Onikawa, Tokyo
          </span>
        </div>
      </nav>

      
      <nav className="md:hidden relative w-full h-20 px-5 flex items-center justify-between text-white">
        <div className="w-[113px] h-full shrink-0" />

        <button
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="z-[90] w-10 h-10 flex items-center justify-center pointer-events-auto text-white"
        >
          <MorphIcon icon={isOpen ? X : Menu} />
        </button>
      </nav>

      <div
        className={`md:hidden fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
          isOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-7 text-white text-lg tracking-wide">
          {mobileItems.map((link, index) => (
            <a
              key={index}
              href="#"
              onClick={closeMenu}
              className={`capitalize transition-all duration-500 hover:text-amber-200 ${
                isOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
              style={{
                transitionDelay: isOpen ? `${index * 60}ms` : "0ms",
              }}
            >
              {link}
            </a>
          ))}

          <span
            className={`mt-3 text-white/60 text-sm transition-all duration-500 ${
              isOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={{
              transitionDelay: isOpen ? `${mobileItems.length * 60}ms` : "0ms",
            }}
          >
            Onikawa, Tokyo
          </span>
        </div>
      </div>
    </header>
  );
});

export default Nav;