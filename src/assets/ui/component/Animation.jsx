import React, { useState, useEffect } from 'react';

const Animation = ({ onComplete }) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [coffeeHeight, setCoffeeHeight] = useState(0);
  const [streamOpacity, setStreamOpacity] = useState(0);
  const [streamHeight, setStreamHeight] = useState(58);
  const [textColor, setTextColor] = useState('#8e3218');
  const [bottomMessageOpacity, setBottomMessageOpacity] = useState(1);
  const [finalActive, setFinalActive] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const totalDuration = 5200;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  useEffect(() => {
    const startTime = performance.now();
    let animationFrameId;

    const animateLoader = (now) => {
      const elapsed = now - startTime;
      let progress = elapsed / totalDuration;
      progress = Math.min(progress, 1);

      const eased = easeOutCubic(progress);
      const value = Math.floor(eased * 100);

      setCurrentValue(value);
      setCoffeeHeight(eased * 82);

      if (progress > 0.03) {
        setStreamOpacity(Math.min(progress * 2.5, 1));
      }

      const calculatedStreamHeight = Math.max(30, 58 - eased * 20);
      setStreamHeight(calculatedStreamHeight);

      if (value >= 70) {
        setTextColor('#f3ede1');
      } else {
        setTextColor('#8e3218');
      }

      if (progress > 0.82) {
        setBottomMessageOpacity(1 - (progress - 0.82) / 0.18);
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateLoader);
      } else {
        finishLoading();
      }
    };

    const finishLoading = () => {
      setCurrentValue(100);
      setCoffeeHeight(100);
      setStreamOpacity(0);
      setBottomMessageOpacity(0);

      setTimeout(() => {
        setFinalActive(true);
        
        // Wait for final screen to display, then initiate fade out of the entire loader
        setTimeout(() => {
          setFadeOut(true);
          
          // Wait for fade out to complete before notifying App.jsx to unmount
          setTimeout(() => {
             if(onComplete) onComplete();
          }, 800); 
        }, 2200); // Gave a bit more time here to let the bottom text animation finish

      }, 550);
    };

    animationFrameId = requestAnimationFrame(animateLoader);

    return () => cancelAnimationFrame(animationFrameId);
  }, [onComplete]);

  return (
    <main className={`fixed inset-0 w-full h-full overflow-hidden bg-[#f3ede1] text-[#8e3218] isolate font-sans select-none z-[9999] transition-opacity duration-700 ease-in-out ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* BRAND */}
      <div className="absolute top-[7%] left-1/2 -translate-x-1/2 z-20 text-[clamp(18px,1.8vw,28px)] font-medium tracking-[-0.04em] text-[#8e3218] whitespace-nowrap">
        BREWIN°
      </div>

      {/* TAGLINE */}
      <div className="absolute top-[calc(7%+42px)] left-1/2 -translate-x-1/2 z-20 text-[clamp(7px,0.55vw,10px)] tracking-[0.38em] uppercase text-[#8e3218] whitespace-nowrap">
        Good coffee takes time
      </div>

      {/* COFFEE STREAM */}
      <div
        className="absolute top-[-15px] left-1/2 -translate-x-1/2 w-[clamp(8px,0.7vw,13px)] h-[58%] z-12 origin-top transition-opacity duration-500 ease-out"
        style={{
          opacity: streamOpacity,
          height: `${streamHeight}%`,
        }}
      >
        <div className="absolute top-0 left-1/2 w-full h-full -translate-x-1/2 bg-[linear-gradient(90deg,#4a170b_0%,#8e3218_25%,#4b170b_48%,#a74723_67%,#431308_100%)] rounded-[50%_50%_45%_45%] drop-shadow-[0_0_4px_rgba(92,35,18,0.22)] animate-[streamMove_1.1s_ease-in-out_infinite]"></div>
        <div className="absolute top-0 left-1/2 w-[2px] h-full -translate-x-1/2 bg-[rgba(255,225,183,0.35)] rounded-full animate-[streamHighlight_1.2s_ease-in-out_infinite]"></div>
      </div>

      {/* DROPLETS */}
      <div className="absolute top-0 left-1/2 w-[180px] h-[250px] -translate-x-1/2 z-13 pointer-events-none">
        <span className="absolute w-[5px] h-[9px] bg-[#7e2b14] rounded-[50%_50%_55%_55%] opacity-0 left-[27%] top-[80px] animate-[dropOne_2.2s_infinite]"></span>
        <span className="absolute w-[5px] h-[9px] bg-[#7e2b14] rounded-[50%_50%_55%_55%] opacity-0 left-[66%] top-[115px] animate-[dropTwo_2.6s_0.5s_infinite]"></span>
        <span className="absolute w-[5px] h-[9px] bg-[#7e2b14] rounded-[50%_50%_55%_55%] opacity-0 left-[42%] top-[160px] animate-[dropThree_2.4s_0.9s_infinite]"></span>
      </div>

      {/* PERCENTAGE */}
      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 text-center pointer-events-none">
        <div
          className="font-serif text-[clamp(80px,11vw,190px)] leading-[0.82] font-normal tracking-[-0.075em] tabular-nums min-w-[2.5ch] transition-colors duration-450 ease-out"
          style={{ color: textColor }}
        >
          {currentValue}
        </div>
        <div className="mt-[18px] font-sans text-[clamp(12px,1vw,18px)] tracking-[0.25em] text-[#8e3218]">
          %
        </div>
      </div>

      {/* COFFEE LIQUID - Fixed gaps on wide screens */}
      <div
        className="absolute left-[-50%] bottom-[-5%] w-[200%] z-8 bg-[linear-gradient(180deg,#7e2b14_0%,#64200f_35%,#431308_100%)] rounded-[50%_50%_0_0] overflow-visible shadow-[inset_0_20px_45px_rgba(174,79,35,0.28),inset_0_-50px_100px_rgba(30,5,1,0.32)] transition-[height] duration-75 linear"
        style={{ height: `${coffeeHeight}%` }}
      >
        <div className="absolute left-0 top-[-9px] w-full h-[35px] bg-[radial-gradient(ellipse_at_center,rgba(185,77,34,0.65),rgba(91,24,10,0.15)_48%,transparent_70%)] blur-[2px] animate-[surfacePulse_2s_ease-in-out_infinite]"></div>

        {/* WAVE */}
        <div className="absolute left-0 top-[-24px] w-full h-[70px] overflow-visible animate-[waveFloat_2.8s_ease-in-out_infinite]">
          <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="w-full h-full block overflow-visible">
            <path
              className="fill-[#8e3218]"
              d="M0,48 C100,15 180,80 280,48 C380,15 460,80 560,48 C660,15 740,80 840,48 C940,15 1020,80 1120,48 C1160,35 1180,40 1200,48 L1200,100 L0,100 Z"
            ></path>
            <path
              className="fill-none stroke-[rgba(214,117,67,0.42)] stroke-[2] animate-[highlightMove_3.2s_ease-in-out_infinite]"
              d="M0,48 C100,15 180,80 280,48 C380,15 460,80 560,48 C660,15 740,80 840,48 C940,15 1020,80 1120,48 C1160,35 1180,40 1200,48"
            ></path>
          </svg>
        </div>

        {/* RIPPLES */}
        <div className="absolute left-1/2 top-[-3px] w-[50px] h-[15px] -translate-x-1/2 scale-0 border border-[rgba(225,140,88,0.65)] rounded-full opacity-0 animate-[rippleAnimation_1.7s_ease-out_infinite]"></div>
        <div className="absolute left-1/2 top-[-3px] w-[50px] h-[15px] -translate-x-1/2 scale-0 border border-[rgba(225,140,88,0.65)] rounded-full opacity-0 animate-[rippleAnimation_1.7s_ease-out_infinite_0.55s]"></div>
        <div className="absolute left-1/2 top-[-3px] w-[50px] h-[15px] -translate-x-1/2 scale-0 border border-[rgba(225,140,88,0.65)] rounded-full opacity-0 animate-[rippleAnimation_1.7s_ease-out_infinite_1.05s]"></div>
      </div>

      {/* BOTTOM MESSAGE */}
      <div
        className="absolute bottom-[7%] sm:bottom-[5%] left-1/2 -translate-x-1/2 z-20 text-center text-[clamp(7px,0.6vw,11px)] leading-[1.7] tracking-[0.35em] uppercase text-[#8e3218] whitespace-nowrap transition-opacity duration-400 ease-out"
        style={{ opacity: bottomMessageOpacity }}
      >
        <div className="w-[28px] h-[1px] mx-auto mb-[12px] bg-[#8e3218]"></div>
        Brewing something beautiful
      </div>
     
    </main>
  );
};

export default Animation;