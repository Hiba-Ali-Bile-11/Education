import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCourse } from "../services/course_service";
import Swal from "sweetalert2";

function CreateCourse() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    lecturer: "",
    duration: "",
    price: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createCourse(form);

      const result = await Swal.fire({
        icon: "success",
        title: "Course Created!",
        text: "Your course was added successfully 🎉",
        confirmButtonText: "Go Dashboard",
        confirmButtonColor: "#2563EB",
      });

      if (result.isConfirmed) {
        navigate("/dashboard/admin-dashboard");
      }

      setForm({
        title: "",
        description: "",
        lecturer: "",
        duration: "",
        price: "",
        imageUrl: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Something went wrong 😢",
        confirmButtonColor: "#EF4444",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F3F4F6] via-white to-[#E0F2FE] px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        <div className="bg-gradient-to-r from-[#1E40AF] to-[#2563EB] p-5">
          <h1 className="text-white text-2xl font-bold">
            🚀 Create Course
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#2563EB]"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#2563EB]"
          />

          <input
            type="text"
            name="lecturer"
            value={form.lecturer}
            onChange={handleChange}
            placeholder="Lecturer"
            required
            className="w-full p-3 border rounded-xl"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              placeholder="Duration"
              required
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              required
              className="w-full p-3 border rounded-xl"
            />
          </div>

          <input
            type="text"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            required
            className="w-full p-3 border rounded-xl"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#1E40AF] to-[#2563EB] text-white py-3 rounded-xl hover:scale-105 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Create Course"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default CreateCourse;