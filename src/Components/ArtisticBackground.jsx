import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";

function ArtisticBackground() {
  const container = useRef(null);
  const shapesRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const shapes = shapesRef.current;

      // Floating Animation (Random movements)
      shapes.forEach((shape, i) => {
        gsap.to(shape, {
          x: "random(-100, 100)",
          y: "random(-100, 100)",
          rotation: "random(-180, 180)",
          scale: "random(0.8, 1.2)",
          duration: "random(10, 20)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      // Mouse Interaction
      const onMouseMove = (e) => {
        const { clientX, clientY } = e;
        const x = (clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const y = (clientY / window.innerHeight - 0.5) * 2; // -1 to 1

        shapes.forEach((shape, i) => {
          const depth = (i + 1) * 20; // Parallax depth
          gsap.to(shape, {
            x: `+=${x * depth}`,
            y: `+=${y * depth}`,
            duration: 1,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };

      window.addEventListener("mousemove", onMouseMove);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
      };
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={container}
      id="animation-container"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      {/* SHAPE 1: Yellow Orb */}
      <div
        ref={(el) => (shapesRef.current[0] = el)}
        className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] min-w-[300px] min-h-[300px] bg-brand-yellow/20 rounded-full blur-[80px] mix-blend-screen opacity-60"
      ></div>

      {/* SHAPE 2: White Mist */}
      <div
        ref={(el) => (shapesRef.current[1] = el)}
        className="absolute top-1/2 right-0 w-[40vw] h-[40vw] min-w-[400px] min-h-[400px] bg-brand-white/10 rounded-full blur-[100px] mix-blend-screen opacity-50"
      ></div>

      {/* SHAPE 3: Gray Blob */}
      <div
        ref={(el) => (shapesRef.current[2] = el)}
        className="absolute bottom-0 left-1/3 w-[35vw] h-[35vw] min-w-[350px] min-h-[350px] bg-brand-gray/30 rounded-full blur-[60px] mix-blend-screen opacity-40"
      ></div>

      {/* PARTICLES */}
      {/* Handled via CSS or simpler elements if needed, but bio-blobs are main visual */}
    </div>
  );
}

export default ArtisticBackground;
