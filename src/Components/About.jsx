import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function About() {
  const container = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
          end: "bottom bottom",
          scrub: 1,
        },
        x: -50,
        opacity: 0.5,
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      id="about"
      className="relative w-full py-32 bg-brand-black overflow-hidden flex flex-col md:flex-row items-center justify-center"
    >
      {/* Background "GHOST" text for texture */}
      <h2
        className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          font-display text-[20vw] text-brand-gray/10
          pointer-events-none select-none whitespace-nowrap z-0
        "
      >
        DESDE 2019
      </h2>

      <div className="relative z-10 max-w-5xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left: Image / Visual */}
        <div className="relative group">
          <div
            className="absolute inset-0 bg-brand-yellow translate-x-4 translate-y-4 -z-10 
                  group-hover:translate-x-2 group-hover:translate-y-2 
                  transition-transform duration-500 ease-out"
          ></div>

          <div
            className="w-full aspect-square bg-brand-gray overflow-hidden 
                  grayscale hover:grayscale-0 transition-all duration-500"
          >
            {/* Placeholder for About Image */}
            <div className="w-full h-full bg-[url('/about-img.png')] bg-cover bg-center"></div>
          </div>
        </div>

        {/* Right: Text Content */}
        <div ref={textRef} className="text-left">
          <span className="font-marker text-brand-yellow text-xl mb-4 block">
            Quem Somos
          </span>
          <h3 className="font-display text-5xl md:text-7xl text-brand-white leading-[0.9] mb-8">
            NÃO SÓ UMA MARCA. <br />
            <span className="text-brand-gray stroke-text">UM MOVIMENTO.</span>
          </h3>
          <p className="font-body text-brand-white/80 text-lg leading-relaxed mb-6">
            Há 5 anos, <strong className="text-brand-yellow">GHOST ARTE</strong>{" "}
            transforma roupas simples em obras de arte urbanas únicas. Não
            pintamos apenas em tecido; injetamos atitude, rebeldia e identidade
            em cada costura.
          </p>
          <p className="font-body text-brand-white/60 text-base leading-relaxed">
            Nascida das ruas, para as ruas. Acreditamos no poder da expressão
            artesanal. Não existem duas peças iguais, porque não existem duas
            pessoas iguais.
          </p>

          <div className="mt-8 flex gap-4">
            <div className="px-4 py-2 border border-brand-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-brand-white">
              Arte Urbana
            </div>
            <div className="px-4 py-2 border border-brand-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-brand-white">
              Customização
            </div>
            <div className="px-4 py-2 border border-brand-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-brand-white">
              Identidade
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
