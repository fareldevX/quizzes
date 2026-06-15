import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuMenu, LuX } from "react-icons/lu";

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const userSessionRaw = localStorage.getItem("quiz_user_session");

  const scrollToSection = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHomeClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAuthClick = () => {
    setIsOpen(false);
    if (userSessionRaw) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-(--border-subtle) text-secondary z-50 font-poppins">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div
          className="flex items-center space-x-3 cursor-pointer select-none"
          onClick={handleHomeClick}
        >
          <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-black text-lg shadow-sm">
            Q
          </div>
          <span className="font-black text-xl tracking-tight text-secondary">
            Quizzes
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={handleHomeClick}
            className="text-sm font-bold text-slate-500 hover:text-secondary transition cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="text-sm font-bold text-slate-500 hover:text-secondary transition cursor-pointer"
          >
            Fitur
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-sm font-bold text-slate-500 hover:text-secondary transition cursor-pointer"
          >
            Cara Kerja
          </button>
        </div>

        <div className="hidden md:block">
          <button
            onClick={handleAuthClick}
            className="bg-primary hover:bg-blue-700 text-white font-bold text-sm px-5 py-2.5 rounded-xl cursor-pointer transition shadow-lg shadow-blue-500/10 active:scale-[0.98]"
          >
            {userSessionRaw ? "Dasbor" : "Masuk"}
          </button>
        </div>

        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition cursor-pointer"
          >
            {isOpen ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden fixed left-0 right-0 top-16 bg-white border-b border-(--border-subtle) px-6 py-6 space-y-4 shadow-xl transition-all duration-300 ease-in-out z-40 transform ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col space-y-3.5">
          <button
            onClick={handleHomeClick}
            className="text-left font-bold text-slate-600 hover:text-secondary transition py-1"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="text-left font-bold text-slate-600 hover:text-secondary transition py-1"
          >
            Fitur
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-left font-bold text-slate-600 hover:text-secondary transition py-1"
          >
            Cara Kerja
          </button>

          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={handleAuthClick}
              className="w-full bg-primary hover:bg-blue-700 text-white font-bold text-sm py-3 rounded-xl cursor-pointer transition shadow-lg shadow-blue-500/10 text-center block"
            >
              {userSessionRaw ? "Dasbor" : "Masuk"}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
