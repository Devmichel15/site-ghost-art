import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function GalleryArts() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Create a specific selection for the gallery items
      const items = gsap.utils.toArray(".gallery-item");

      gsap.from(items, {
        y: 100,
        opacity: 0,
        duration: 1, // base duration for each item's fade
        stagger: {
          amount: 1.5, // total amount of time the stagger will take
          from: "random",
        },
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top", // Starts when top of section hits top of viewport
          end: "+=100%", // Ends after scrolling 100% of the viewport height past the start
          scrub: true, // Link animation progress to scrollbar
          pin: true, // Optional: Pin the section to allow user to scroll 'through' the animation.
          // Given "ocupando a viewport inteira" and "revelação progressiva", pinning usually makes this effect much better.
          // However, strictly following "animation controlada por ScrollTrigger" with start/end/scrub.
          // I will NOT pin by default unless "ocupando a viewport inteira" implies it acts as a full-screen slide.
          // The requirement "A animação termina quando o scroll percorre toda a section (end: "+=100%")" usually works best with pinning if the content fits in one viewport,
          // OR if the section is very tall.
          // Since the content is a grid, it might be taller than viewport.
          // Let's stick to the core request: start: "top top", end: "+=100%".
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-black py-20 px-4" // Visual requirements
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Images wrapped in div.gallery-item */}
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product9.jpeg"
            alt="Graffiti colorido em parede urbana de Luanda"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product10.jpeg"
            alt="Mural artístico com rosto feminino estilizado"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product11.jpeg"
            alt="Arte de rua abstrata com cores vibrantes"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product12.jpeg"
            alt="Stencil art em muro de concreto"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product13.jpeg"
            alt="Ilustração urbana de personagem angolano"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
        <div className="gallery-item overflow-hidden rounded-lg shadow-lg">
          <img
            src="/product14.jpeg"
            alt="Grafiti lettering estilo wildstyle"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>
    </section>
  );
}

export default GalleryArts;
