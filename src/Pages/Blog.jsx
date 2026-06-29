import { Search } from "lucide-react";
import Header from "../component/Header";

function Blog() {
  const blogs = [
    {
      id: 1,
      title: "Top 10 Study Tips for University Students",
      image:
        "https://images.pexels.com/photos/4778611/pexels-photo-4778611.jpeg",
      date: "August 2025",
      category: "Education",
    },
    {
      id: 2,
      title: "Why Online Learning Is The Future",
      image:
        "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg",
      date: "August 2025",
      category: "Technology",
    },
    {
      id: 3,
      title: "How To Improve Programming Skills",
      image:
        "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg",
      date: "August 2025",
      category: "Programming",
    },
    {
      id: 4,
      title: "Best Career Paths In Information Technology",
      image:
        "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
      date: "August 2025",
      category: "Career",
    },
    {
      id: 5,
      title: "Benefits Of Learning Accounting",
      image:
        "https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg",
      date: "August 2025",
      category: "Accounting",
    },
    {
      id: 6,
      title: "Time Management For Students",
      image:
        "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg",
      date: "August 2025",
      category: "Productivity",
    },
  ];

  return (
    <>
    <Header/>
    
    <div className="bg-white min-h-screen mt-4">

      {/* Hero */}
      <section className="bg-[#1E40AF] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-6xl font-bold text-white">
            Our Blog
          </h1>

          <p className="text-blue-100 text-lg mt-6 max-w-3xl mx-auto">
            Explore educational insights, study tips, career advice,
            and technology trends to help you grow academically and
            professionally.
          </p>

        </div>
      </section>

      {/* Search */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="relative max-w-xl mx-auto">
          <Search
            className="absolute left-4 top-4 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search blog articles..."
            className="w-full pl-12 pr-4 py-4 border rounded-2xl outline-none focus:border-[#1E40AF]"
          />
        </div>

      </section>

      {/* Featured Blog */}
      <section className="max-w-7xl mx-auto px-6 pb-20">

        <div className="grid lg:grid-cols-2 gap-10 bg-blue-50 rounded-3xl overflow-hidden">

          <img
            src="https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg"
            alt=""
            className="w-full h-full object-cover"
          />

          <div className="p-10 flex flex-col justify-center">

            <span className="bg-[#1E40AF] text-white px-4 py-2 rounded-full w-fit">
              Featured Article
            </span>

            <h2 className="text-4xl font-bold text-[#1E40AF] mt-6">
              The Future Of Education In The Digital Age
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              Discover how technology is transforming education through
              online learning platforms, artificial intelligence,
              virtual classrooms, and personalized learning experiences.
            </p>

            <button className="mt-8 bg-[#1E40AF] text-white px-8 py-4 rounded-xl w-fit">
              Read More
            </button>

          </div>

        </div>

      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="flex flex-wrap gap-4 justify-center mb-12">

          {[
            "All",
            "Education",
            "Technology",
            "Programming",
            "Career",
            "Accounting",
          ].map((category) => (
            <button
              key={category}
              className="px-5 py-2 rounded-full border border-[#1E40AF] text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white duration-300"
            >
              {category}
            </button>
          ))}

        </div>

      </section>

      {/* Blog Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 duration-300"
            >
              <img
                src={blog.image}
                alt=""
                className="w-full h-60 object-cover"
              />

              <div className="p-6">

                <span className="text-sm text-[#1E40AF] font-semibold">
                  {blog.category}
                </span>

                <h3 className="text-2xl font-bold text-[#1E40AF] mt-3">
                  {blog.title}
                </h3>

                <p className="text-gray-500 mt-3">
                  {blog.date}
                </p>

                <button className="mt-5 text-[#1E40AF] font-semibold">
                  Read More →
                </button>

              </div>
            </div>
          ))}

        </div>

      </section>
    </div>
    </>
  );
}

export default Blog;