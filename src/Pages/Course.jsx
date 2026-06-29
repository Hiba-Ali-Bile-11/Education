import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllCourses } from "../services/course_service";
// import AdminCard from "../component/AdminCard";
import UserCard from "../component/UserCard";
import Header from "../component/Header";
// import AdminCard from "../components/AdminCard";

function Course() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const res = await getAllCourses();
      setCourses(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <>
     <Header/>
    
    <div className="p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Courses</h1>

        <Link
          to="/courses/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Course
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {courses.map((c) => (
          <UserCard key={c.id} course={c} />
        ))}
      </div>
    </div>
    </>

  );
}

export default Course;