import { useState } from "react";
import Sidebar from "../../components/layouts/sidebar";
import TopNavbar from "../../components/layouts/top-navbar";
import { Outlet, useLocation } from "react-router-dom";

function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const location = useLocation();
  const questionPage = "/dashboard/learn/question";

  return location.pathname === questionPage ? (
    <>
      <Outlet />
    </>
  ) : (
    <div className="flex h-screen w-full">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNavbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-6 bg-page">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
