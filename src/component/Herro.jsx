import img1 from "../images/student.png";
import img2 from "../images/muslim girl2.jpg";
import img3 from "../images/muslim girl 3.jpg";

function Herro() {
  return (
    <div className="bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#0F172A] min-h-screen flex items-center px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">

        {/* LEFT SIDE */}
        <div className="md:w-1/2 text-white space-y-5 animate-fadeIn">

          <span className="bg-white/20 px-4 py-1 rounded-full text-sm backdrop-blur-md">
            🚀 Welcome to Learn Flow
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Learn, Grow & Succeed
            <br />
            Anytime, Anywhere
          </h1>

          <p className="text-white/80">
            Join thousands of students learning modern skills in development,
            design, and technology with professional courses.
          </p>

          {/* BUTTONS */}
          <div className="flex items-center gap-4 pt-4">

            <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300">
              Explore Courses
            </button>

            {/* avatars */}
            <div className="flex items-center">
              <img className="w-10 h-10 rounded-full border-2 border-white" src={img2} />
              <img className="w-10 h-10 rounded-full -ml-3 border-2 border-white" src={img3} />
              <span className="bg-white text-black px-3 py-2 rounded-full text-sm -ml-2">
                20+
              </span>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative md:w-1/2 flex justify-center">

          {/* FLOAT BACK CARDS */}
          <div className="absolute w-72 h-72 bg-yellow-300 rounded-2xl rotate-6 opacity-40 animate-bounce"></div>
          <div className="absolute w-72 h-72 bg-green-300 rounded-2xl -rotate-6 opacity-40 animate-pulse"></div>

          {/* IMAGE */}
          <img
            src={img1}
            alt="student"
            className="relative w-[350px] rounded-full border-8 border-white shadow-2xl hover:scale-105 transition duration-500"
          />

          {/* FLOAT TAGS */}
          <span className="absolute top-10 left-5 bg-white text-blue-700 px-3 py-1 rounded-full text-sm shadow-md animate-pulse">
            Development
          </span>

          <span className="absolute bottom-10 left-0 bg-white text-purple-700 px-3 py-1 rounded-full text-sm shadow-md animate-bounce">
            Graphic Design
          </span>

          <span className="absolute bottom-20 right-0 bg-white text-green-700 px-3 py-1 rounded-full text-sm shadow-md animate-pulse">
            UI/UX Design
          </span>

        </div>

      </div>
    </div>
  );
}

export default Herro;
// import img1 from "../images/student.png"
// import img2 from "../images/muslim girl2.jpg"
// import img3 from "../images/muslim girl 3.jpg"
// function Herro(){
//   return <>
  
//   <div className="bg-[#444444]  h-[700px] ">
   
    

//     {/* hero */}
//     <div className="mt-10 flex justify-between px-10 mt-32">
//       {/* hero left */}
//     <div className="w-[600px]">
//       <p className="text-white bg-[#e8dea9] w-56 text-center p-1  rounded-2xl ">Welcome to learn more</p>
//       <h1 className="text-[60px] text-white font-semibold">Learn Grow and Succeed-Anaytime, Anywhere</h1>
//       <p className="text-white mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, quidem odio placeat ducimus harum quo animi accusantium numquam quis aliquam doloremque, pariatur deleniti quasi magni quos quaerat eveniet modi nisi!</p>
//       <div className="mt-10 flex space-x-4">
//         <button className="bg-[#ffd700] px-10 py-2 rounded-3xl text-[#464848] font-semibold">Explore More Now</button>
//         <div className="flex">
//           <img className="w-12 h-12 rounded-full" src={img2} alt="" />
//           <img className="w-12 h-12 rounded-full -ml-4" src={img3} alt="" />
//           {/* <button className="bg-slate-50 rounded-full px-5 py-5 "></button> */}
//           <button className="bg-white rounded-full font-semibold -ml-2 px-2 py-2 ">20+</button>
//         </div>
//       </div>

    
//     </div>
//     {/* hero right */}
//     <div>
//       <div className="relative w-96 ">
//         <div className="absolute top-30 left-1 bg-yellow-100 h-[450px] w-80 rounded-xl transform -rotate-6"></div>
//         <div className="absolute top-30 left-6 bg-green-200 h-[450px] w-80 rounded-xl transform -rotate-3"></div>
//         <div className="absolute top-30 left-16 bg-red-200 h-[450px] w-80 rounded-xl transform -rotate-2 "></div>
//         <img
//           src={img1}
//           alt="Student"
//           className="h-[440px] rounded-full absolute top-1 left-16"
//         />
//         <div className="flex gap-2">
//           <span className="absolute top-56 left-4 transform -rotate-270 bg-orange-300 text-orange-900 px-3 py-1 rounded-full text-sm">Development</span>
//           <span className="absolute top-72 -left-4 transform -rotate-12 bg-purple-300 text-purple-900 px-3 py-1 rounded-full text-sm">Graphic Design</span>
//           <span className="absolute top-96 left-10 transform -rotate-45 bg-lime-300 text-lime-900 px-3 py-1 rounded-full text-sm">UI/UX Design</span>
//         </div>
//       </div>
//     </div>


//   </div>

  

//   </div>


   
 


  

  
//   </>
// }
// export default Herro
