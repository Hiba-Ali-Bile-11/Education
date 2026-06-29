import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Eye, Trash2, Edit, Save, UserRound } from "lucide-react";
import Swal from "sweetalert2";

import { deleteCourse, updateCourse } from "../services/course_service";

function AdminCard({ course, onDelete, onUpdate }) {
  if (!course) return null;

  const [showEdit, setShowEdit] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    lecturer: "",
    price: "",
    imageUrl: "",
    duration: "",
  });

  useEffect(() => {
    setFormData({
      title: course.title || "",
      description: course.description || "",
      lecturer: course.lecturer || "",
      price: course.price || "",
      imageUrl: course.imageUrl || "",
      duration: course.duration || "",
    });
  }, [course]);

  // ================= DELETE =================
  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Delete Course?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteCourse(course.id);

      await Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Course has been deleted.",
        timer: 2000,
        showConfirmButton: false,
      });

      if (onDelete) onDelete(course.id);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: "Something went wrong 😢",
      });
    }
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    const confirm = await Swal.fire({
      title: "Update Course?",
      text: "Do you want to save changes?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#2563EB",
      cancelButtonColor: "#6B7280",
      confirmButtonText: "Yes, Update",
    });

    if (!confirm.isConfirmed) return;

    try {
      const updated = await updateCourse(course.id, formData);

      await Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Course updated successfully 🎉",
        timer: 2000,
        showConfirmButton: false,
      });

      setShowEdit(false);

      if (onUpdate) onUpdate(updated);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Something went wrong 😢",
      });
    }
  };

  return (
    <>
      {/* ================= CARD ================= */}
      <div className="relative group rounded-2xl overflow-hidden border border-gray-100 bg-gradient-to-br from-white via-[#F3F4F6] to-[#E0F2FE] shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">

        <div className="h-1 bg-gradient-to-r from-[#1E40AF] to-[#2563EB]"></div>

        {/* IMAGE */}
        <div className="relative overflow-hidden">
          <img
            src={course.imageUrl || "https://images.unsplash.com/photo-1498050108023-c5249f4df085"}
            className="h-44 w-full object-cover group-hover:scale-110 transition duration-700"
            alt="course"
          />

          <span className="absolute top-3 right-3 bg-[#2563EB] text-white text-sm px-3 py-1 rounded-full shadow-lg">
            ${course.price}
          </span>
        </div>

        {/* CONTENT */}
        <div className="p-4 space-y-3">

          <h2 className="text-lg font-bold text-gray-800">
            {course.title}
          </h2>

          <p className="text-sm text-gray-600 line-clamp-2">
            {course.description}
          </p>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border">
            <UserRound className="text-[#2563EB]" />
            <div>
              <p className="text-xs text-gray-500">Lecturer</p>
              <p className="font-semibold">{course.lecturer}</p>
            </div>
          </div>

          <p className="text-sm text-gray-500">⏱ {course.duration}</p>

          {/* ACTIONS */}
          <div className="flex justify-between items-center mt-4">

            <Link
              to={`/courses/${course.id}`}
              className="flex items-center gap-1 text-green-600"
            >
              <Eye size={18} /> View
            </Link>

            <button
              onClick={() => setShowEdit(true)}
              className="flex items-center gap-1 text-blue-600"
            >
              <Edit size={18} /> Edit
            </button>

            <button
              onClick={handleDelete}
              className="flex items-center gap-1 text-red-500"
            >
              <Trash2 size={18} /> Delete
            </button>

          </div>
        </div>
      </div>

      {/* ================= EDIT MODAL ================= */}
      {showEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white w-[450px] rounded-2xl overflow-hidden shadow-2xl">

            <div className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] p-4 text-white font-bold">
              ✏️ Update Course
            </div>

            <div className="p-5 space-y-3">

              <input
                className="w-full p-3 border rounded-xl"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Title"
              />

              <input
                className="w-full p-3 border rounded-xl"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Description"
              />

              <input
                className="w-full p-3 border rounded-xl"
                value={formData.lecturer}
                onChange={(e) => setFormData({ ...formData, lecturer: e.target.value })}
                placeholder="Lecturer"
              />

              <div className="grid grid-cols-2 gap-3">

                <input
                  className="w-full p-3 border rounded-xl"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Price"
                />

                <input
                  className="w-full p-3 border rounded-xl"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="Duration"
                />

              </div>

              <input
                className="w-full p-3 border rounded-xl"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="Image URL"
              />

              <div className="flex justify-between pt-3">

                <button
                  onClick={() => setShowEdit(false)}
                  className="px-4 py-2 bg-gray-300 rounded-xl"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl flex items-center gap-1"
                >
                  <Save size={16} /> Save
                </button>

              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminCard;