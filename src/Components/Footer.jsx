function Footer() {
  return (
    <footer
      id="contact"
      className="bg-brand-black border-t border-brand-gray/20 pt-20 pb-10 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        {/* BRAND */}
        <div className="max-w-md">
          <h2 className="font-display text-5xl text-brand-white mb-6">
            GHOST ARTE
          </h2>
          <p className="font-body text-brand-white/50 text-sm leading-relaxed max-w-xs">
            Transformando ruas e guarda-roupas. Arte urbana, pinturas
            personalizadas e identidade única. Nascida em 2019.
          </p>
        </div>

        {/* SOCIAL LINKS */}
        <div className="flex flex-col gap-4">
          <span className="font-marker text-brand-yellow text-lg mb-2">
            Conectar
          </span>
          <a
            href="https://instagram.com/ghost.arte5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-brand-white hover:text-brand-yellow transition-colors flex items-center gap-2"
          >
            Instagram <span className="opacity-50 text-xs">@ghost.arte5</span>
          </a>
          <a
            href="https://tiktok.com/@ghost.arte5"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-brand-white hover:text-brand-yellow transition-colors flex items-center gap-2"
          >
            TikTok <span className="opacity-50 text-xs">@ghost.arte5</span>
          </a>
          <a
            href="https://facebook.com/GHOST-ARTE"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-brand-white hover:text-brand-yellow transition-colors flex items-center gap-2"
          >
            Facebook <span className="opacity-50 text-xs">GHOST-ARTE</span>
          </a>
          <a
            href="https://wa.me/244927742098"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-brand-white hover:text-brand-yellow transition-colors flex items-center gap-2"
          >
            WhatsApp{" "}
            <span className="opacity-50 text-xs">+244 927 742 098</span>
          </a>
        </div>
      </div>

      <div className="border-t border-brand-gray/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-brand-white/20 text-xs">
          &copy; {new Date().getFullYear()} GHOST ARTE. Todos os Direitos
          Reservados.
        </p>
        <p className="font-body text-brand-white/20 text-xs">
          Feito por <span className="text-brand-yellow"><a href="https://portfolio-michel-cesar.onrender.com/">Michel César</a></span>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
