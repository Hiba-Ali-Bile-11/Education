import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, BookOpen, PlusCircle, Menu, X, LogOut } from "lucide-react";

function Sidebar() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    // remove login
    localStorage.removeItem("auth");

    // redirect to home
    navigate("/");
  };

  return (
    <>
      {/* Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 z-50 bg-[#1E40AF] text-white p-2 rounded-lg"
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 z-40
        bg-gradient-to-b from-[#1E40AF] to-[#2563EB]
        text-white shadow-2xl
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="p-5 text-2xl font-bold border-b border-white/20">
          🎓 EduAdmin
        </div>

        {/* LINKS */}
        <nav className="p-4 space-y-3">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20"
          >
            <Home size={20} />
            Dashboard
          </Link>

          <Link
            to="/dashboard/admin-dashboard"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/20"
          >
            <BookOpen size={20} />
            Admin Dashboard
          </Link>

          <Link
            to="/dashboard/create"
            className="flex items-center gap-3 p-3 rounded-lg bg-white text-[#1E40AF] font-semibold"
          >
            <PlusCircle size={20} />
            Create Course
          </Link>

        </nav>

        {/* LOGOUT BUTTON */}
        <div className="absolute bottom-16 w-full px-4">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3 rounded-lg bg-red-500 hover:bg-red-600 transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        {/* FOOTER */}
        <div className="absolute bottom-0 w-full p-4 text-xs text-white/70">
          © 2026 EduAdmin Panel
        </div>
      </div>
    </>
  );
}

export default Sidebar;