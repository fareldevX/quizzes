import { NavLink, useNavigate } from "react-router-dom";
import { LuX, LuLayoutDashboard, LuLogOut } from "react-icons/lu";

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem("quiz_user_session");
    navigate("/");
    if (onClose) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed md:static top-0 bottom-0 left-0 z-50 w-64 h-screen flex flex-col p-4 bg-white border-r border-gray-200 shadow-xl md:shadow-none transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between p-4 mb-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center font-bold text-lg">
              <span>Q</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900">Quizzes</h1>
              <p className="text-xs font-medium text-slate-400">
                Dasbor Pengguna
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <LuX size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5 flex-1 px-2">
          <NavLink
            to="/dashboard"
            end
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-4 py-2.5 px-3 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-blue-50 text-primary"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            <LuLayoutDashboard size={18} />
            Dasbor
          </NavLink>
        </nav>

        <div className="pt-4 px-2 border-t border-slate-100">
          <button
            onClick={handleLogOut}
            className="w-full flex items-center gap-3 py-2.5 px-3 text-sm font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
          >
            <LuLogOut size={16} /> Keluar
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
