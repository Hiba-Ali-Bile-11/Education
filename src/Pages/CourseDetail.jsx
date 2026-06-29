import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCourseById } from "../services/course_service";

// lucide icons
import { User, Clock, DollarSign, BookOpen } from "lucide-react";
import Header from "../component/Header";

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourse();
  }, []);

  
  const loadCourse = async () => {
    try {
      const res = await getCourseById(id);
      setCourse(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-[#1E3A8A] animate-pulse">
        Loading course...
      </div>
    );
  }

  if (!course) {
    return (
      <p className="text-center mt-10 text-red-500">
        Course not found
      </p>
    );
  }

  return (
    <>
    <Header/>
    
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E0F2FE] flex justify-center items-center p-6">

      {/* CARD */}
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-[1.01] transition duration-300">

        {/* IMAGE */}
        <div className="relative">
          <img
            src={course.imageUrl}
            className="w-full h-72 object-cover"
          />

          <div className="absolute inset-0 bg-black/30"></div>

          <h1 className="absolute bottom-4 left-6 text-white text-3xl font-bold">
            {course.title}
          </h1>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-4">

          <p className="text-gray-700 text-lg">
            {course.description}
          </p>

          {/* INFO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

            <div className="flex items-center gap-2 bg-[#F1F5F9] p-3 rounded-lg">
              <User className="text-[#1E3A8A]" />
              <span>{course.lecturer}</span>
            </div>

            <div className="flex items-center gap-2 bg-[#F1F5F9] p-3 rounded-lg">
              <Clock className="text-[#1E3A8A]" />
              <span>{course.duration}</span>
            </div>

            <div className="flex items-center gap-2 bg-[#F1F5F9] p-3 rounded-lg">
              <DollarSign className="text-[#1E3A8A]" />
              <span className="font-bold text-[#1E3A8A]">
                ${course.price}
              </span>
            </div>

          </div>

          {/* BUTTON */}
          <div className="mt-6 flex justify-between items-center">

            <button className="bg-[#1E3A8A] text-white px-5 py-2 rounded-lg hover:bg-[#3B82F6] transition">
              Enroll Now
            </button>

            <BookOpen className="text-[#1E3A8A] w-6 h-6 animate-bounce" />

          </div>

        </div>
      </div>
    </div>

    </>
  );
}

export default CourseDetail;