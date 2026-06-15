import { LuGithub, LuLinkedin, LuGlobe } from "react-icons/lu";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white text-slate-500 py-16 border-t border-(--border-subtle) font-poppins">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        <div className="space-y-4">
          <div
            className="flex items-center space-x-3 cursor-pointer select-none group w-fit"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-black text-lg shadow-sm transition-transform group-hover:scale-105">
              Q
            </div>
            <span className="font-black text-xl tracking-tight text-secondary">
              Quizzes
            </span>
          </div>
          <p className="text-sm font-medium text-slate-400 leading-relaxed max-w-sm">
            Platform kuis interaktif modern untuk menguji dan mengasah pemahaman
            teknologi serta pengembangan web secara real-time.
          </p>
        </div>

        <div className="flex flex-col space-y-3 md:items-center">
          <div className="flex flex-col space-y-2.5 md:items-start">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-4">
              Navigasi
            </span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm font-semibold text-slate-500 hover:text-primary transition cursor-pointer text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm font-semibold text-slate-500 hover:text-primary transition cursor-pointer text-left"
            >
              Fitur Utama
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-sm font-semibold text-slate-500 hover:text-primary transition cursor-pointer text-left"
            >
              Cara Kerja
            </button>
          </div>
        </div>

        <div className="flex flex-col space-y-4 md:items-end">
          <span className="text-xs font-bold text-secondary uppercase tracking-wider">
            Tautan Profesional
          </span>
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-blue-50 border border-slate-100 transition-all duration-200 cursor-pointer shadow-xs"
              aria-label="GitHub"
            >
              <LuGithub size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-blue-50 border border-slate-100 transition-all duration-200 cursor-pointer shadow-xs"
              aria-label="LinkedIn"
            >
              <LuLinkedin size={18} />
            </a>
            <a
              href="https://portfolio.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-primary hover:bg-blue-50 border border-slate-100 transition-all duration-200 cursor-pointer shadow-xs"
              aria-label="Portfolio"
            >
              <LuGlobe size={18} />
            </a>
          </div>
          <p className="text-[11px] font-medium text-slate-400 md:text-right pt-2 border-t border-slate-100 w-full md:w-auto">
            &copy; {currentYear} Quizzes. Crafted for Frontend Challenge.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
