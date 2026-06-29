import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import Header from "../component/Header";

function Contact() {
  return (
    <>
    <Header/>

    <div className="bg-white min-h-screen mt-8">

      {/* Hero */}
      <section className="bg-[#1E40AF] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-6xl font-bold text-white">
            Contact Us
          </h1>

          <p className="text-blue-100 text-lg mt-6 max-w-2xl mx-auto">
            Have questions about our courses or educational services?
            We'd love to hear from you. Send us a message and our team
            will get back to you as soon as possible.
          </p>

        </div>
      </section>

      {/* Contact Info */}
      <section className="max-w-7xl mx-auto px-6 -mt-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <MapPin
              size={40}
              className="mx-auto text-[#1E40AF]"
            />

            <h3 className="font-bold text-xl mt-4 text-[#1E40AF]">
              Address
            </h3>

            <p className="text-gray-600 mt-2">
              Mogadishu, Somalia
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <Phone
              size={40}
              className="mx-auto text-[#1E40AF]"
            />

            <h3 className="font-bold text-xl mt-4 text-[#1E40AF]">
              Phone
            </h3>

            <p className="text-gray-600 mt-2">
              +252 61 1234567
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <Mail
              size={40}
              className="mx-auto text-[#1E40AF]"
            />

            <h3 className="font-bold text-xl mt-4 text-[#1E40AF]">
              Email
            </h3>

            <p className="text-gray-600 mt-2">
              info@education.com
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
            <Clock
              size={40}
              className="mx-auto text-[#1E40AF]"
            />

            <h3 className="font-bold text-xl mt-4 text-[#1E40AF]">
              Working Hours
            </h3>

            <p className="text-gray-600 mt-2">
              Mon - Sat: 8AM - 6PM
            </p>
          </div>

        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <span className="bg-blue-100 text-[#1E40AF] px-4 py-2 rounded-full font-medium">
              Get In Touch
            </span>

            <h2 className="text-5xl font-bold text-[#1E40AF] mt-6">
              We'd Love To Hear
              <br />
              From You
            </h2>

            <p className="text-gray-600 mt-6 text-lg leading-8">
              Whether you're interested in enrolling in our courses,
              partnering with us, or simply have a question, our team
              is ready to help.
            </p>

            <img
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
              alt="Contact"
              className="mt-10 rounded-3xl shadow-xl h-[350px] w-full object-cover"
            />

          </div>

          {/* Form */}
          <div className="bg-blue-50 p-10 rounded-3xl shadow-lg">

            <h3 className="text-3xl font-bold text-[#1E40AF] mb-8">
              Send Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-[#1E40AF]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-[#1E40AF]"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-[#1E40AF]"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full p-4 rounded-xl border border-gray-200 outline-none resize-none focus:border-[#1E40AF]"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#1E40AF] text-white py-4 rounded-xl font-semibold hover:bg-blue-900 duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-[#1E40AF] py-20">
        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold text-white">
            Start Your Learning Journey Today
          </h2>

          <p className="text-blue-100 mt-6 text-lg">
            Join thousands of students who are already learning and
            building successful careers with us.
          </p>

          <button className="mt-8 bg-white text-[#1E40AF] px-8 py-4 rounded-xl font-bold hover:scale-105 duration-300">
            Explore Courses
          </button>

        </div>
      </section>

    </div>
    </>
  );
}

export default Contact;