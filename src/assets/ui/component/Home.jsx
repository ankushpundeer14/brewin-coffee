import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Nav from "./Nav";

gsap.registerPlugin(ScrollTrigger);

export let Home = () => {
  let spotlightGalleryRef = useRef(null);
  let logoRef = useRef(null);
  let heroInnerRef = useRef(null);
  let heroOverlayRef = useRef(null);
  let navRef = useRef(null);

  let headingRef = useRef(null);
  let accentTextRef = useRef(null);
  let subtextRef = useRef(null);
  let buttonsRef = useRef(null);

  let headlineText = "Coffee That Slaps.";
  let headlineLetters = headlineText.split("");
  let accentLines = ["Wake up.", "Work hard.", "Repeat."];

  useEffect(() => {
    let lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    let updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let galleryEl = spotlightGalleryRef.current;
    let logoEl = logoRef.current;
    let navEl = navRef.current;
    let subtextEl = subtextRef.current;
    let buttonsEl = buttonsRef.current;

    let charElements = headingRef.current.querySelectorAll(".char");
    let accentCharElements =
      accentTextRef.current.querySelectorAll(".char-accent");

    gsap.set(galleryEl, { xPercent: -50, yPercent: -50 });
    gsap.set([subtextEl, buttonsEl], { opacity: 0, y: 20 });

    let mediaQuery = window.matchMedia("(max-width: 1000px)");
    let logoStartScale = mediaQuery.matches ? 2 : 5;

    let handleResize = (e) => {
      logoStartScale = e.matches ? 2 : 5;
    };
    mediaQuery.addEventListener("change", handleResize);

    let lerp = (from, to, t) => from + (to - from) * t;
    let mapRange = (value, rangeStart, rangeEnd) =>
      gsap.utils.clamp(0, 1, (value - rangeStart) / (rangeEnd - rangeStart));

    let heroTrigger = ScrollTrigger.create({
      trigger: ".hero-section",
      start: "top top",
      end: `+=${window.innerHeight * 1.5}px`,
      pin: true,
      pinSpacing: true,
      onUpdate: (self) => {
        let scrollProgress = self.progress;

        let galleryProgress = mapRange(scrollProgress, 0, 0.75);
        let galleryScale = lerp(0.5, 1.0, galleryProgress);
        gsap.set(galleryEl, {
          scale: galleryScale,
          xPercent: -50,
          yPercent: -50,
        });

        let videoElements = galleryEl.querySelectorAll("video");
        videoElements.forEach((video) => {
          gsap.set(video, { scale: lerp(1.0, 1.25, galleryProgress) });
        });

        let currentLogoScale = lerp(logoStartScale, 1, galleryProgress);

        let startY = window.innerHeight - 80;
        let endY = 48 - logoEl.offsetHeight / 2;

        gsap.set(logoEl, {
          xPercent: -50,
          y: lerp(startY, endY, galleryProgress),
          scale: currentLogoScale,
          zIndex: 60,
        });

        let navOpacity = mapRange(galleryProgress, 0.5, 1.0);
        gsap.set(navEl, {
          opacity: navOpacity,
          pointerEvents: navOpacity > 0.1 ? "auto" : "none",
        });

        let fadeDuration = 0.1;
        charElements.forEach((char, index) => {
          let itemStart = 0.1 + index * 0.02;
          let itemProgress = mapRange(
            galleryProgress,
            itemStart,
            itemStart + fadeDuration
          );
          gsap.set(char, { opacity: itemProgress });
        });

        accentCharElements.forEach((char, index) => {
          let itemStart = 0.2 + index * 0.015;
          let itemProgress = mapRange(
            galleryProgress,
            itemStart,
            itemStart + fadeDuration
          );
          gsap.set(char, { opacity: itemProgress });
        });

        let contentProgress = mapRange(galleryProgress, 0.3, 0.6);
        gsap.set([subtextEl, buttonsEl], {
          opacity: contentProgress,
          y: lerp(20, 0, contentProgress),
        });
      },
    });

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      heroTrigger.kill();
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <div className="bg-[#0f0f0f] text-white overflow-x-hidden font-sans selection:bg-[#c4d500] selection:text-black relative">
      
      <section className="hero-section relative w-full h-[100svh] overflow-hidden bg-[#0f0f0f]">
        
        {/* NAV AND LOGO MOVED INSIDE THE PINNED SECTION */}
        <Nav ref={navRef} />

        <div
          ref={logoRef}
          className="absolute top-0 left-1/2 flex justify-center items-center transform-gpu z-[60] pointer-events-none"
          style={{ width: "113px" }}
        >
          <h2 className="font-sans text-2xl tracking-widest font-medium uppercase text-white pointer-events-auto">
            BREWIN<sup className="text-sm">®</sup>
          </h2>
        </div>

        <div
          ref={heroInnerRef}
          className="hero-inner relative w-full h-full will-change-transform"
        >
          <div
            ref={spotlightGalleryRef}
            className="absolute top-1/2 left-1/2 w-[calc(300%+2rem)] h-[calc(300svh+2rem)] flex gap-4 will-change-transform opacity-40 brightness-75"
          >
            {[...Array(3)].map((_, colIdx) => (
              <div
                key={colIdx}
                className="hero-spotlight-col flex-1 flex flex-col h-[calc(300svh+2rem)] gap-4"
              >
                {[
                  "/video2.mp4",
                  "/video1.mp4",
                  "/video3.mp4",
                  "/video.mp4",
                  "/video1.mp4",
                  "/video2.mp4",
                  "/video2.mp4",
                  "/video1.mp4",
                  "/video3.mp4",
                ]
                  .slice(colIdx * 3, colIdx * 3 + 3)
                  .map((videoSrc, vIdx) => (
                    <div
                      key={vIdx}
                      className="hero-spotlight-item relative flex-1 overflow-hidden rounded-lg"
                    >
                      <video
                        src={videoSrc}
                        loop
                        autoPlay
                        muted
                        playsInline
                        className="relative w-full h-full object-cover scale-[1.25] will-change-transform"
                      />
                    </div>
                  ))}
              </div>
            ))}
          </div>

          <div className="absolute top-1/2 left-6 md:left-20 -translate-y-1/2 w-[90%] md:w-[45%] max-w-[650px] flex flex-col items-start gap-6 z-20 will-change-transform">
            <h1
              ref={headingRef}
              className="font-serif italic font-normal tracking-tight text-[clamp(4rem,8vw,120px)] leading-[1.05] text-[#f4ebd0]"
            >
              {headlineLetters.map((char, index) => (
                <span
                  key={index}
                  className="char inline-block opacity-0 will-change-[opacity]"
                  style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                >
                  {char}
                </span>
              ))}
            </h1>
            <p
              ref={subtextRef}
              className="text-white/80 text-base md:text-lg font-light leading-relaxed max-w-[420px]"
            >
              Brewed bold. Served loud. No sugarcoating, just caffeine doing
              what it does best.
            </p>
            <div
              ref={buttonsRef}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2 w-full"
            >
              <a
                href="#order"
                className="bg-[#f4ebd0] text-neutral-900 hover:bg-[#c4d500] font-medium px-8 py-3.5 rounded-full text-sm transition-all shadow-lg text-center w-full sm:w-auto"
              >
                Order Now
              </a>
              <a
                href="#space"
                className="border border-white/20 hover:border-white text-white font-medium px-8 py-3.5 rounded-full text-sm backdrop-blur-sm transition-all text-center w-full sm:w-auto"
              >
                Visit Our Space
              </a>
            </div>
          </div>

          <div className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 hidden lg:block text-right z-20 pointer-events-none">
            <h5
              ref={accentTextRef}
              className="font-serif italic text-[#f4ebd0] text-[clamp(1.5rem,2.5vw,2.5rem)] leading-snug"
            >
              {accentLines.map((line, lineIdx) => (
                <div key={lineIdx} className="block">
                  {line.split("").map((char, charIdx) => (
                    <span
                      key={charIdx}
                      className="char-accent inline-block opacity-0 will-change-[opacity]"
                      style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              ))}
            </h5>
          </div>
        </div>
        <div
          ref={heroOverlayRef}
          className="hero-overlay absolute top-0 left-0 w-full h-full bg-black opacity-0 pointer-events-none will-change-[opacity]"
        />
      </section>
    </div>
  );
};