import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const services = [
  {
    id: 1,
    title: "Customização de T-Shirts",
    desc: "Transforme os seus básicos em peças urbanas únicas.",
  },
  {
    id: 2,
    title: "Pintura Artística",
    desc: "Arte pintada à mão em casacos, jeans e hoodies.",
  },
  {
    id: 3,
    title: "Arte em Telas",
    desc: "Pinturas cruas e expressivas para o seu espaço.",
  },
  {
    id: 4,
    title: "Retratos",
    desc: "Retratos de estilo urbano com identidade forte.",
  },
  {
    id: 5,
    title: "Marcas & Eventos",
    desc: "Pintura ao vivo e customização para eventos exclusivos.",
  },
];

function Services() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.batch(".service-card", {
        interval: 0.1,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
          });
        },
        start: "top 85%",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="services"
      className="
        relative w-full py-24
        bg-[url('/bg-services.jpg')]
        bg-cover bg-center bg-no-repeat
        overflow-hidden
      "
    >
      {/* Overlay urbano */}
      <div className="absolute inset-0 bg-brand-black/80 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90 z-0" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 z-0 pointer-events-none" />

      {/* Paint separator */}
      <div className="absolute top-0 left-0 w-full h-16 bg-brand-yellow/10 -skew-y-2 origin-top-left z-10 mix-blend-screen" />

      <div className="relative z-20 max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <span className="font-marker text-brand-yellow text-xl">
            O Que Fazemos
          </span>
          <h2 className="font-display text-6xl md:text-8xl text-brand-white leading-none mt-2">
            NOSSA <br /> ARTE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`
                service-card
                relative p-8
                border-l-4 border-brand-gray
                bg-brand-gray/5 hover:bg-brand-gray/10
                hover:border-brand-yellow
                transition-all duration-300
                opacity-0 translate-y-20
                ${index % 2 !== 0 ? "md:translate-y-12" : ""}
              `}
            >
              <span className="absolute -top-4 -right-4 text-6xl font-display text-brand-white/5 select-none">
                0{index + 1}
              </span>

              <h3 className="font-display text-3xl text-brand-white mb-4 uppercase tracking-wide">
                {service.title}
              </h3>

              <p className="font-body text-brand-white/70 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
