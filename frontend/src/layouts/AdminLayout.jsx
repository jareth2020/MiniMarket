import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Navbar from "../components/Navbar.jsx";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 px-6 pb-10">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
}
