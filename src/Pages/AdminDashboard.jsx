 
 import React, { useEffect, useState } from "react";
  import AdminCard from "../component/AdminCard";
  import { getAllCourses } from "../services/course_service";

  function AdminDashboard() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    // GET ALL COURSES
    useEffect(() => {
      const fetchData = async () => {
        try {
          const data = await getAllCourses();

          console.log("API DATA:", data);

          // ✅ SAFE FIX (IMPORTANT)
          const result = Array.isArray(data)
            ? data
            : data?.data
            ? data.data
            : [];

          setCourses(result);
        } catch (err) {
          console.log("Error loading courses", err);
          setCourses([]);
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, []);

    // DELETE from UI
    const handleDelete = (id) => {
      setCourses((prev) => prev.filter((c) => c.id !== id));
    };

    // UPDATE from UI
    const handleUpdate = (updatedCourse) => {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === updatedCourse.id ? updatedCourse : c
        )
      );
    };

    return (
      <div className="p-6 bg-gray-100 min-h-screen">

        {/* HEADER */}
        <h1 className="text-2xl font-bold mb-6">
          Admin Dashboard
        </h1>

        {/* LOADING */}
        {loading ? (
          <p className="text-gray-500">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-gray-500">No courses found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {courses.map((course) => (
              <AdminCard
                key={course.id}
                course={course}
                onDelete={handleDelete}
                onUpdate={handleUpdate}
              />
            ))}

          </div>
        )}

      </div>
    );
  }

  export default AdminDashboard;  