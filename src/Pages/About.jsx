import React from 'react'
import Header from '../component/Header';
export default function About() {
  return (
    <>
    <Header/>
    <div className="bg-white">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-blue-100 text-[#1E40AF] px-4 py-2 rounded-full font-medium">
              About Our Education Platform
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold text-[#1E40AF] mt-6 leading-tight">
              Empowering Education
              <br />
              Inspiring Futures
            </h1>

            <p className="text-gray-600 text-lg mt-6 leading-8">
              We are dedicated to helping students achieve their goals through
              quality education, expert instructors, and innovative learning
              experiences. Our mission is to make learning accessible,
              engaging, and effective for everyone.
            </p>

            <button className="mt-8 bg-[#1E40AF] text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-900 transition">
              Explore Courses
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200"
              alt="Students"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h2 className="text-3xl font-bold text-[#1E40AF] mb-4">
                Our Mission
              </h2>

              <p className="text-gray-600 leading-8">
                Our mission is to provide accessible, affordable, and
                high-quality education that empowers learners with practical
                knowledge and valuable skills for success.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <h2 className="text-3xl font-bold text-[#1E40AF] mb-4">
                Our Vision
              </h2>

              <p className="text-gray-600 leading-8">
                We envision a future where every student has access to
                world-class educational opportunities regardless of location
                or background.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200"
                alt="Education"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-5xl font-bold text-[#1E40AF] mb-6">
                Our Achievements
              </h2>

              <p className="text-gray-600 text-lg mb-10">
                We have helped thousands of students gain knowledge, improve
                skills, and achieve academic success.
              </p>

              <div className="grid grid-cols-2 gap-6">

                <div className="bg-blue-50 p-6 rounded-2xl">
                  <h3 className="text-4xl font-bold text-[#1E40AF]">
                    10K+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Students
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl">
                  <h3 className="text-4xl font-bold text-[#1E40AF]">
                    150+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Courses
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl">
                  <h3 className="text-4xl font-bold text-[#1E40AF]">
                    50+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Teachers
                  </p>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl">
                  <h3 className="text-4xl font-bold text-[#1E40AF]">
                    95%
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Success Rate
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-blue-50 py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1E40AF]">
              Why Choose Us
            </h2>

            <p className="text-gray-600 mt-4">
              Discover what makes our educational platform unique.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-[#1E40AF] mb-3">
                Quality Education
              </h3>
              <p className="text-gray-600">
                Carefully designed courses with practical knowledge.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold text-[#1E40AF] mb-3">
                Modern Learning
              </h3>
              <p className="text-gray-600">
                Interactive lessons using modern educational technologies.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-[#1E40AF] mb-3">
                Career Growth
              </h3>
              <p className="text-gray-600">
                Develop skills that help you succeed professionally.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1E40AF]">
              Meet Our Team
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800"
                  alt="Instructor"
                  className="w-full h-80 object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-2xl font-bold text-[#1E40AF]">
                    Instructor Name
                  </h3>

                  <p className="text-gray-500">
                    Senior Educator
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1E40AF] py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold text-white">
            Ready To Start Learning?
          </h2>

          <p className="text-blue-100 mt-6 text-lg">
            Join thousands of students and unlock your potential today.
          </p>

          <button className="mt-8 bg-white text-[#1E40AF] px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
            Get Started
          </button>

        </div>
      </section>

    </div>

    </>
  );
}