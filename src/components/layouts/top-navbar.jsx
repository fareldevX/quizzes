import { LuMenu } from "react-icons/lu";

function TopNavbar({ onMenuClick }) {
  return (
    <nav className="sticky top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="block md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
          aria-label="Open Sidebar"
        >
          <LuMenu size={22} />
        </button>

        <div className="text-base font-bold text-slate-800">
          <h1>Tampilan Dasbor</h1>
        </div>
      </div>
    </nav>
  );
}

export default TopNavbar;
