import Button from "./button";

function Section2() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Images */}
          <div className="flex gap-4 justify-center">

            <div className="space-y-4">
              <img
                className="w-64 h-64 object-cover rounded-3xl shadow-lg hover:scale-105 duration-300"
                src="https://images.pexels.com/photos/4144225/pexels-photo-4144225.jpeg"
                alt=""
              />

              <img
                className="w-64 h-64 object-cover rounded-3xl shadow-lg hover:scale-105 duration-300"
                src="https://images.pexels.com/photos/4143800/pexels-photo-4143800.jpeg"
                alt=""
              />
            </div>

            <img
              className="w-80 h-[540px] object-cover rounded-3xl shadow-xl hover:scale-105 duration-300"
              src="https://images.pexels.com/photos/4145038/pexels-photo-4145038.jpeg"
              alt=""
            />
          </div>

          {/* Content */}
          <div>

            <span className="bg-blue-100 text-[#1E40AF] px-4 py-2 rounded-full font-medium">
              About Us
            </span>

            <h1 className="text-5xl font-bold text-[#1E40AF] mt-6 leading-tight">
              Empowering Students
              <br />
              For A Better Future
            </h1>

            <p className="text-gray-600 text-lg leading-8 mt-6">
              We are committed to providing high-quality education that
              empowers students with knowledge, practical skills, and
              confidence to achieve their academic and professional goals.
              Through innovative teaching methods and experienced instructors,
              we help learners unlock their full potential.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-xl duration-300">
                <h2 className="text-4xl font-bold text-[#1E40AF]">
                  15K+
                </h2>
                <p className="text-gray-600 mt-2">
                  Students Worldwide
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-xl duration-300">
                <h2 className="text-4xl font-bold text-[#1E40AF]">
                  250+
                </h2>
                <p className="text-gray-600 mt-2">
                  Professional Courses
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-xl duration-300">
                <h2 className="text-4xl font-bold text-[#1E40AF]">
                  100+
                </h2>
                <p className="text-gray-600 mt-2">
                  Expert Instructors
                </p>
              </div>

              <div className="bg-blue-50 p-6 rounded-2xl shadow-md hover:shadow-xl duration-300">
                <h2 className="text-4xl font-bold text-[#1E40AF]">
                  98%
                </h2>
                <p className="text-gray-600 mt-2">
                  Student Satisfaction
                </p>
              </div>

            </div>

            {/* Button */}
            <button className="mt-10 bg-[#1E40AF] text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-900 duration-300">
              Learn More
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Section2;