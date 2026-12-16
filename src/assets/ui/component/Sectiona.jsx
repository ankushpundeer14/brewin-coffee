import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

let Sectiona = () => {
  let containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",           
          end: "+=350%",              
          scrub: 2,            
          pin: true         
        }
      });

      
      tl.to(".door-left", { xPercent: -100, ease: "power1.inOut" }, 0)
        .to(".door-right", { xPercent: 100, ease: "power1.inOut" }, 0)

      
        .fromTo(".reveal-content", 
          { scale: 0.3, opacity: 0 }, 
          { scale: 1.0, opacity: 1, ease: "power1.inOut" }, 
          0
        );
    }, containerRef);

    return () => ctx.revert(); 
  }, []);

  return (
    <section ref={containerRef} className="reveal-section bg-[#f7f3ed] text-[#8e3b26] h-screen w-full relative overflow-hidden flex justify-center items-center font-sans">
      
      
      <div className="door-left absolute top-0 left-0 h-full w-1/2 bg-[#2c1e16] z-30 will-change-transform"></div>
      <div className="door-right absolute top-0 right-0 h-full w-1/2 bg-[#2c1e16] z-30 will-change-transform"></div>


      <div className="reveal-content relative z-10 w-full h-full flex flex-col py-10 px-6 md:px-16 lg:px-24">
        

        <div className="text-xs md:text-sm font-bold tracking-widest uppercase mb-12">
          // No Fluff, Just Coffee
        </div>

  
        <div className="flex flex-col lg:flex-row justify-between items-start flex-1 max-w-7xl mx-auto w-full gap-12 lg:gap-8">
          
        
          <div className="flex flex-col w-full lg:w-[35%]">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.1] mb-12 lg:mb-20">
              Our <span className="italic font-serif">Coffee</span>,<br />
              Our <span className="italic font-serif">Rules</span>.
            </h1>
            
            <img 
              src="https://images.unsplash.com/photo-1602094898055-8aa48d7333fe?q=80&w=387&auto=format&fit=crop" 
              alt="Smiling Baristas" 
              className="w-[280px] h-[320px] object-cover rounded-t-[150px] self-start md:ml-12 lg:ml-20 shadow-sm"
            />
          </div>

          
          <div className="flex flex-col w-full lg:w-[35%] lg:mt-32 px-4">
            <p className="text-lg md:text-xl font-medium leading-relaxed mb-6 text-[#8e3b26]/90">
              We're not a franchise. We're not chasing trends. We roast, grind, and brew for the ones who crave real coffee — not a lifestyle accessory. Beans from local farmers, roasted fresh, crafted by hands that don't shake.
            </p>
            
            <a href="#explore" className="text-sm font-bold underline underline-offset-[6px] decoration-2 hover:text-[#6e2b1b] transition-colors duration-300 w-max mb-16">
              Explore More
            </a>

            
            <div className="flex items-center gap-3 mt-10 lg:mt-24">
              <div className="w-8 h-8 rounded-full border-[1.5px] border-[#8e3b26] flex items-center justify-center text-xs font-serif italic">
                lc
              </div>
              <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">
                Strong Coffee. Honest Caffeine. First.
              </span>
            </div>
          </div>

          
          <div className="flex w-full lg:w-[30%] justify-center lg:justify-end">
            <img 
              src="https://plus.unsplash.com/premium_photo-1674930412380-1c394135677d?q=80&w=387&auto=format&fit=crop" 
              alt="Barista Pouring Coffee" 
              className="w-[300px] h-[400px] object-cover rounded-[120px] shadow-sm lg:-mt-10"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Sectiona;