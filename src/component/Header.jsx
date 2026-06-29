import React from "react";
import { Link } from "react-router-dom";
import { Search, BookOpen, LogIn } from "lucide-react";

function Header() {
  return (
    <header className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide">
          🎓 Learn Flow
        </h1>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-gray-200 transition">
            Home
          </Link>

          <Link to="/About" className="hover:text-gray-200 transition">
            About
          </Link>

          <Link to="/Contact" className="hover:text-gray-200 transition">
            Contact
          </Link>

          <Link to="/Blog" className="hover:text-gray-200 transition">
            Blog
          </Link>

          <Link
            to="/courses"
            className="flex items-center gap-1 bg-white text-[#1E40AF] px-3 py-1 rounded-lg hover:scale-105 transition"
          >
            <BookOpen size={16} />
            Courses
          </Link>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          <Search className="cursor-pointer hover:text-gray-200 transition" />

          <Link
            to="/login"
            className="flex items-center gap-1 border border-white px-3 py-1 rounded-lg hover:bg-white hover:text-[#1E40AF] transition"
          >
            <LogIn size={16} />
            Login
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;