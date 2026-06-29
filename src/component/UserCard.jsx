import { Link } from "react-router-dom";
import { User, BookOpen } from "lucide-react";

function UserCard({ course }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">

      {/* IMAGE */}
      <div className="relative overflow-hidden">

        <img
          src={course.imageUrl || "https://images.unsplash.com/photo-1498050108023-c5249f4df085"}
          alt={course.title}
          className="h-48 w-full object-cover transform hover:scale-110 transition duration-500"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/10"></div>

      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-3">

        {/* TITLE */}
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          {course.title}
        </h2>

        {/* LECTURER */}
        <p className="text-gray-600 text-sm flex items-center gap-2">
          <User className="w-4 h-4 text-blue-500" />
          {course.lecturer}
        </p>

        {/* BUTTON */}
        <Link
          to={`/courses/${course.id}`}
          className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] text-white px-4 py-2 rounded-lg hover:scale-105 transition"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default UserCard;