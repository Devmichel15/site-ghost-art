import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";

function Header() {
  const navLinks = [
    { label: "A Marca", href: "#about" },
    { label: "História", href: "#history" },
    { label: "Serviços", href: "#services" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Contacto", href: "#contact" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Animation for Mobile Menu
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (isMenuOpen) {
        // Lock body scroll
        document.body.style.overflow = "hidden";

        // Timeline for opening
        const tl = gsap.timeline();
        tl.to(menuRef.current, {
          x: 0,
          duration: 0.5,
          ease: "power3.out",
        }).fromTo(
          linksRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: "power2.out" },
          "-=0.2",
        ); // Overlap slightly
      } else {
        // Unlock body scroll
        document.body.style.overflow = "auto";

        // Timeline for closing
        gsap.to(menuRef.current, {
          x: "100%",
          duration: 0.4,
          ease: "power3.in",
        });
      }
    });

    return () => ctx.revert();
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 
          flex items-center justify-between 
          px-6 py-6 md:px-12 
          transition-all duration-300
          ${scrolled ? "bg-brand-black/90 backdrop-blur-md py-4" : "bg-transparent"}
        `}
      >
        {/* LOGO AREA */}
        <div className="flex items-center gap-3 group cursor-pointer z-50 relative">
          <div className="h-12 w-auto overflow-hidden rounded-sm rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300 border-2 border-white/10 group-hover:border-brand-yellow/50">
            <img
              src="/logo.jpeg"
              alt="GHOST ARTE"
              className="h-full w-auto object-contain"
            />
          </div>
          <span className="font-display text-2xl tracking-widest text-brand-white group-hover:text-brand-yellow transition-colors duration-300">
            GHOST ARTE
          </span>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className="
        relative
        font-body text-sm font-bold uppercase tracking-widest 
        text-brand-white/80 hover:text-[#FFFB00] 
        transition-colors duration-300
      "
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              {link.label}

              {/* UNDERLINE DRAW */}
              <motion.img
                src="/draw.png" // sua imagem sem fundo
                alt=""
                className="
          pointer-events-none
          absolute left-0 -bottom-2
          w-full flex  h-auto
          opacity-80 -z-50
        "
                variants={{
                  rest: {
                    scaleX: 0,
                    opacity: 0,
                  },
                  hover: {
                    scaleX: 1,
                    opacity: 1,
                  },
                }}
                transition={{
                  duration: 0.35,
                  ease: "easeOut",
                }}
                style={{ originX: 0 }}
              />
            </motion.a>
          ))}
        </div>

        {/* MOBILE MENU TRIGGER */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-brand-white z-50 relative p-2 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <div className="w-8 h-6 flex flex-col justify-between items-end">
            <span
              className={`
                h-0.5 bg-brand-white transition-all duration-300 
                ${isMenuOpen ? "w-8 -rotate-45 translate-y-2.5 bg-brand-yellow" : "w-8"}
              `}
            />
            <span
              className={`
                h-0.5 bg-brand-white transition-all duration-300 
                ${isMenuOpen ? "opacity-0" : "w-6"}
              `}
            />
            <span
              className={`
                h-0.5 bg-brand-white transition-all duration-300 
                ${isMenuOpen ? "w-8 rotate-45 -translate-y-3 bg-brand-yellow" : "w-4"}
              `}
            />
          </div>
        </button>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-brand-black flex flex-col items-center justify-center translate-x-full md:hidden"
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gray/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="flex flex-col gap-8 text-center items-center">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)} // Close on click
              ref={(el) => (linksRef.current[i] = el)}
              className="
                font-display text-5xl text-brand-white 
                hover:text-[#FFD800] transition-colors 
                uppercase tracking-wide
                opacity-0
              "
            >
              {link.label}
            </a>
          ))}

          <div
            ref={(el) => (linksRef.current[navLinks.length] = el)}
            className="mt-8 opacity-0"
          >
            <p className="font-marker text-brand-white/50 text-lg mb-2">
              Siga-nos
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="https://instagram.com/ghost.arte5"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-brand-white/20 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black transition-all"
              >
                IG
              </a>
              <a
                href="https://facebook.com/GHOST-ARTE"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-brand-white/20 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black transition-all"
              >
                FB
              </a>
              <a
                href="https://wa.me/244927742098"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-brand-white/20 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-brand-black transition-all"
              >
                WA
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
