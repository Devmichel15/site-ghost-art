import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function CTA() {
  const container = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        backgroundPosition: "100% 50%",
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative w-full py-32 bg-brand-yellow overflow-hidden flex flex-col items-center justify-center text-center"
    >
      {/* BACKGROUND NOISE TEXTURE */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none mix-blend-multiply"></div>

      <div className="relative z-10 px-6">
        <h2 className="font-display text-7xl md:text-9xl text-brand-black leading-[0.85] mb-8">
          VESTE ATITUDE. <br />
          VESTE <span className="text-white">GHOST ARTE.</span>
        </h2>

        <p className="font-marker text-2xl md:text-4xl text-brand-black/80 mb-12 rotate-2">
          "Queres uma peça única?"
        </p>

        <button
          onClick={() => {
            window.open("https://wa.me/244927742098", "_blank");
          }}
          className="
            group
            relative
            px-10 py-5 
            bg-brand-black 
            text-brand-yellow 
            font-display text-3xl 
            tracking-wide 
            overflow-hidden
            transition-transform duration-300 hover:scale-105 active:scale-95
            shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]
            hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]
          "
        >
          <span className="relative z-10">ENCOMENDA JÁ</span>
          <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></div>
          <span className="absolute inset-0 z-10 flex items-center justify-center text-brand-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-display text-3xl tracking-wide">
            ENCOMENDA JÁ
          </span>
        </button>
      </div>
    </section>
  );
}

export default CTA;
