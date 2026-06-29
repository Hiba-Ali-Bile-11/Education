import { Routes, Route } from "react-router-dom";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Blog from "../Pages/Blog";

import Course from "../Pages/Course";
import CourseDetail from "../Pages/CourseDetail";
import Login from "../Pages/Login";

import DashboardLayout from "../Pages/DashboardLayout";
import Dashboard from "../Pages/Dashboard";
import AdminDashboard from "../Pages/AdminDashboard";
import CreateCourse from "../Pages/CreateCourse";

import NotFound from "../Pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />

      {/* Courses */}
      <Route path="/courses" element={<Course />} />
      <Route path="/courses/:id" element={<CourseDetail />} />

      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="admin-dashboard" element={<AdminDashboard />} />
        <Route path="create" element={<CreateCourse />} />

        {/* Dashboard Not Found */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Global Not Found */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}