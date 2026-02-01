import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const works = [
  {
    id: 1,
    title: "fernanda carlos",
    category: "Arte T-Shirt",
    img: "/product1.jpeg",
    span: "md:col-span-1",
  },
  {
    id: 2,
    title: "Grito Rebelde",
    category: "Arte T-Shirt",
    img: "/product2.jpeg",
    span: "md:col-span-2",
  },
  {
    id: 3,
    title: "Arte-Anime",
    category: "Arte T-Shirt",
    img: "/product3.jpeg",
    span: "md:col-span-2",
  },
  {
    id: 4,
    title: "Veste Ousadia",
    category: "Arte T-Shirt",
    img: "/product4.jpeg",
    span: "md:col-span-1",
  },
  {
    id: 5,
    title: "Veste Coragem",
    category: "Arte T-Shirt",
    img: "/product5.jpeg",
    span: "md:col-span-1",
  },
  {
    id: 6,
    title: "Veste Ghost Arte",
    category: "Arte T-Shirt",
    img: "/product6.jpeg",
    span: "md:col-span-2",
  },
  {
    id: 7,
    title: "Veste Coragem",
    category: "Arte T-Shirt",
    img: "/product7.jpeg",
    span: "md:col-span-2",
  },
  {
    id: 8,
    title: "Veste Ghost Arte",
    category: "Arte T-Shirt",
    img: "/product8.jpeg",
    span: "md:col-span-1",
  },
];

function Portfolio() {
  const container = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.batch(".portfolio-item", {
        interval: 0.1,
        onEnter: (batch) => {
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: "power2.out",
          });
        },
        start: "top 80%",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      id="portfolio"
      className="relative w-full py-24 bg-brand-black px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row items-end justify-between gap-4 border-b border-brand-gray/30 pb-4">
          <div>
            <span className="font-marker text-brand-yellow text-xl">
              Trabalhos Selecionados
            </span>
            <h2 className="font-display text-6xl md:text-8xl text-brand-white leading-none mt-2">
              LANÇAMENTOS <br /> RECENTES
            </h2>
          </div>
          <button className="text-brand-white font-body text-sm font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors">
            Ver Todos os Projetos →
          </button>
        </div>

        {/* BROKEN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          {works.map((work) => (
            <div
              key={work.id}
              className={`
                portfolio-item 
                ${work.span} 
                relative 
                group 
                overflow-hidden 
                opacity-0 
                translate-y-12 
                scale-95
                bg-brand-gray
                cursor-pointer
              `}
            >
              <img
                src={work.img}
                alt={work.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
              />

              {/* HOVER OVERLAY */}
              <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                <span className="font-marker text-brand-yellow text-2xl translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {work.category}
                </span>
                <h3 className="font-display text-5xl text-brand-white uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {work.title}
                </h3>
              </div>

              {/* Paint Border Effect on Hover */}
              <div className="absolute inset-0 border-4 border-brand-yellow opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}

export default Portfolio;
