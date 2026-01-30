import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const comp = useRef(null);
  const textRef = useRef(null);
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Intro Animation
      const tl = gsap.timeline();

      tl.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
      }).from(cardRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: -1,
      });

      // Parallax Effect on Scroll
      gsap.to(textRef.current, {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
          trigger: comp.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, comp);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={comp}
      className="relative h-screen w-full overflow-hidden bg-brand-black flex items-center justify-center p-4"
    >
      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div className="absolute inset-0 bg-black/60 z-10 mix-blend-multiply"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale opacity-50"
        >
          <source src="/video-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* BACKGROUND TYPOGRAPHY */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <h1
          ref={textRef}
          className="
            font-display 
            text-[clamp(150px,25vw,600px)] 
            leading-[0.8] 
            tracking-tighter 
            text-brand-white 
            opacity-20 
            whitespace-nowrap
            mix-blend-overlay
          "
        >
          GHOST ARTE
        </h1>
      </div>

      {/* FLOATING CONTENT / CARDS */}
      <div className="relative z-10 w-full max-w-7xl h-full flex items-center justify-center">
        {/* Main Card / Focal Point (Placeholder for now) */}
        <div
          ref={cardRef}
          className="
            relative 
            w-full max-w-md md:max-w-2xl 
            aspect-4/5 md:aspect-video 
            bg-brand-gray/20 
            backdrop-blur-sm 
            border border-brand-white/10
            p-8
            flex flex-col justify-end
            group
            hover:border-brand-yellow/50
            transition-colors duration-500
          "
        >
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Small Tag */}
          <span className="font-body text-xs md:text-sm text-brand-yellow tracking-widest uppercase mb-4">
            Arte Urbana & Roupa Personalizada
          </span>

          {/* Headline */}
          <h2 className="font-display text-5xl md:text-7xl text-brand-white leading-none mb-6">
            VESTE <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-yellow to-brand-white">
              ATITUDE
            </span>
          </h2>

          <div className="absolute -right-8 -bottom-8 rotate-[-10deg] opacity-80 pointer-events-none">
            <span className="font-marker text-brand-yellow text-2xl md:text-3xl mix-blend-plus-lighter">
              #originOnly
            </span>
          </div>

          {/* EXTRA DECORATIVE ELEMENTS */}
          <div className="absolute -left-12 top-1/2 -rotate-90 opacity-60 hidden md:block">
            <span className="font-body text-xs text-brand-white tracking-[0.5em] uppercase">
              Desde 2019 // Luanda
            </span>
          </div>

          <div className="absolute -top-12 right-0 opacity-60 hidden md:block">
            <span className="font-marker text-brand-white/50 text-xl">
              Arte é Vida
            </span>
          </div>

          {/* CTA Button */}
          <button className="self-start px-8 py-3 bg-brand-yellow text-brand-black font-bold font-body uppercase tracking-wider hover:bg-white transition-colors duration-300">
            Explorar Coleção
          </button>
        </div>
      </div>

      {/* Decorative Paint Splatter or Grunge Texture (CSS only for now) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')] bg-repeat mix-blend-overlay"></div>
    </section>
  );
}

export default Hero;
