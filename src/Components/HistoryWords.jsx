import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function HistoryWords() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // --- Animation Config ---
  // Divided into 3 segments: 0-0.33 (Scene 1), 0.33-0.66 (Scene 2), 0.66-1.0 (Scene 3)

  // Video Opacities
  const video1Opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.35],
    [1, 1, 0],
  );
  const video2Opacity = useTransform(
    scrollYProgress,
    [0.3, 0.35, 0.65, 0.7],
    [0, 1, 1, 0],
  );
  const video3Opacity = useTransform(
    scrollYProgress,
    [0.65, 0.7, 1],
    [0, 1, 1],
  );

  // Text 1: Bottom Up -> Center -> Top Fade out
  const text1Y = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.3],
    ["100%", "0%", "-100%"],
  );
  const text1Opacity = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.3],
    [0, 1, 0],
  );

  // Text 2: Right to Left -> Center -> Left Fade out
  const text2X = useTransform(
    scrollYProgress,
    [0.35, 0.5, 0.65],
    ["100%", "0%", "-100%"],
  );
  const text2Opacity = useTransform(
    scrollYProgress,
    [0.35, 0.5, 0.65],
    [0, 1, 0],
  );

  // Text 3: Scale Up -> Center
  const text3Scale = useTransform(scrollYProgress, [0.7, 0.85], [0.8, 1]);
  const text3Opacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1]);

  return (
    <section
      id="history"
      ref={containerRef}
      className="relative h-[500vh] bg-brand-black"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* --- Background Videos --- */}
        <div className="absolute inset-0 w-full h-full">
          {/* Video 1 */}
          <motion.div
            style={{ opacity: video1Opacity }}
            className="absolute inset-0 w-full h-full z-0"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale opacity-40"
            >
              <source src="/video1.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Video 2 */}
          <motion.div
            style={{ opacity: video2Opacity }}
            className="absolute inset-0 w-full h-full z-0"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale opacity-40"
            >
              <source src="/video2.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Video 3 */}
          <motion.div
            style={{ opacity: video3Opacity }}
            className="absolute inset-0 w-full h-full z-0"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale opacity-40"
            >
              <source src="/video-bg.mp4" type="video/mp4" />
            </video>
          </motion.div>

          {/* Overlay Gradient/Texture for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-brand-black/20 z-1 pointer-events-none" />
        </div>

        {/* --- Text Content --- */}
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none px-4 md:px-20 pt-32 pb-12">
          {/* Scene 1 Text */}
          <motion.div
            style={{ y: text1Y, opacity: text1Opacity }}
            className="absolute flex flex-col items-center text-center"
          >
            <h2 className="font-display text-6xl md:text-9xl tracking-tighter text-brand-white uppercase leading-none">
              A <span className="text-brand-yellow">Origem</span>
            </h2>
            <p className="font-body text-brand-gray text-lg md:text-2xl mt-4 max-w-xl text-center text-brand-white/80">
              Nasceu no concreto, cresceu na alma. A verdadeira arte não pede
              licença. <br />
              <span className="text-brand-yellow/80 font-bold mt-2 block text-sm md:text-lg">
                #ArteUrbana #StreetSoul
              </span>
            </p>
          </motion.div>

          {/* Scene 2 Text */}
          <motion.div
            style={{ x: text2X, opacity: text2Opacity }}
            className="absolute flex flex-col items-start w-full max-w-6xl"
          >
            <h2 className="font-display text-6xl md:text-9xl tracking-tighter text-brand-white uppercase leading-none self-end text-right">
              Quebrando <br /> <span className="stroke-text">Padrões</span>
            </h2>
            <p className="font-body text-xl md:text-2xl mt-6 max-w-lg text-brand-white/80 self-end text-right">
              Onde viam sujeira, nós vimos tela. Onde havia silêncio, nós
              trouxemos cor. <br />
              <span className="text-brand-yellow/80 font-bold mt-2 block text-sm md:text-lg">
                #RevoluçãoVisual #Graffiti #GhostArts
              </span>
            </p>
          </motion.div>

          {/* Scene 3 Text */}
          <motion.div
            style={{ scale: text3Scale, opacity: text3Opacity }}
            className="absolute flex flex-col items-center text-center"
          >
            <h2 className="font-display text-[5rem] md:text-[12rem] tracking-tighter text-brand-white uppercase leading-none mix-blend-overlay">
              Legado
            </h2>
            <div className="absolute inset-0 flex items-center justify-center">
              <h2
                className="font-display text-[5rem] md:text-[12rem] tracking-tighter text-transparent border-white stroke-2"
                style={{ WebkitTextStroke: "2px rgba(255,255,255,0.8)" }}
              >
                Legado
              </h2>
            </div>
            <p className="font-body text-lg md:text-2xl mt-96 md:mt-[30rem] max-w-2xl text-center text-brand-yellow uppercase tracking-widest font-bold">
              Ghost Arts &copy; 2026 <br />
              <span className="text-white/60 text-sm normal-case tracking-normal">
                #FutureIsNow
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HistoryWords;
