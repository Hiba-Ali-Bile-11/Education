import img1 from "../images/student.png"
import img2 from "../images/muslim girl2.jpg"
import img3 from "../images/muslim girl 3.jpg"
function Herro(){
  return <>
  
  <div className="bg-[#444444]  h-[700px] ">
    {/* header */}
  
    <div className="flex justify-between px-8 pt-4">
      <h1 className="text-3xl text-[#ffd700] font-semibold">Learn Flow</h1>
      <div>
        <ul className="flex space-x-10 text-2xl text-[#ffd700] bg-[#7d7878] px-4 rounded-lg w-[570px] py-2">
          <li className="bg-[#444444] px-4 rounded-lg">Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Blog</li>
          <li>Service</li>
        </ul>
      </div>
      <div className="space-x-4 mt-4">
        <i class="fa-solid fa-magnifying-glass text-white"></i>
        <button className="bg-none text-white ">Login</button>
        <button className="bg-white border-none px-4 py-1 rounded-lg">Sing Up</button>
      </div>

    </div>

    {/* hero */}
    <div className="mt-10 flex justify-between px-10 mt-32">
      {/* hero left */}
    <div className="w-[600px]">
      <p className="text-white bg-[#e8dea9] w-56 text-center p-1  rounded-2xl ">Welcome to learn more</p>
      <h1 className="text-[60px] text-white font-semibold">Learn Grow and Succeed-Anaytime, Anywhere</h1>
      <p className="text-white mt-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore, quidem odio placeat ducimus harum quo animi accusantium numquam quis aliquam doloremque, pariatur deleniti quasi magni quos quaerat eveniet modi nisi!</p>
      <div className="mt-10 flex space-x-4">
        <button className="bg-[#ffd700] px-10 py-2 rounded-3xl text-[#464848] font-semibold">Explore More Now</button>
        <div className="flex">
          <img className="w-12 h-12 rounded-full" src={img2} alt="" />
          <img className="w-12 h-12 rounded-full -ml-4" src={img3} alt="" />
          {/* <button className="bg-slate-50 rounded-full px-5 py-5 "></button> */}
          <button className="bg-white rounded-full font-semibold -ml-2 px-2 py-2 ">20+</button>
        </div>
      </div>

    
    </div>
    {/* hero right */}
    <div>
      <div className="relative w-96 ">
        <div className="absolute top-30 left-1 bg-yellow-100 h-[450px] w-80 rounded-xl transform -rotate-6"></div>
        <div className="absolute top-30 left-6 bg-green-200 h-[450px] w-80 rounded-xl transform -rotate-3"></div>
        <div className="absolute top-30 left-16 bg-red-200 h-[450px] w-80 rounded-xl transform -rotate-2 "></div>
        <img
          src={img1}
          alt="Student"
          className="h-[440px] rounded-full absolute top-1 left-16"
        />
        <div className="flex gap-2">
          <span className="absolute top-56 left-4 transform -rotate-270 bg-orange-300 text-orange-900 px-3 py-1 rounded-full text-sm">Development</span>
          <span className="absolute top-72 -left-4 transform -rotate-12 bg-purple-300 text-purple-900 px-3 py-1 rounded-full text-sm">Graphic Design</span>
          <span className="absolute top-96 left-10 transform -rotate-45 bg-lime-300 text-lime-900 px-3 py-1 rounded-full text-sm">UI/UX Design</span>
        </div>
      </div>
    </div>


  </div>

  

  </div>


   {/* <div className="min-h-screen bg-green-900 flex items-center justify-center p-10">
      <div className="bg-lime-200 rounded-xl shadow-lg p-8 max-w-sm text-center">
        <img
          src={img1}
          alt="Student"
          className="rounded-full mx-auto mb-4"
        />
        <h1 className="text-xl font-bold mb-2 text-green-800">Student Name</h1>
        <p className="text-gray-700 mb-4">Learning UI/UX Design, Graphic Design, Development</p>

        <div className="flex flex-wrap justify-center gap-2">
          <span className="bg-purple-300 text-purple-900 px-3 py-1 rounded-full text-sm">Graphic Design</span>
          <span className="bg-orange-300 text-orange-900 px-3 py-1 rounded-full text-sm">Development</span>
          <span className="bg-lime-300 text-lime-900 px-3 py-1 rounded-full text-sm">UI/UX Design</span>
        </div>
      </div>
    </div> */}
 


  

  
  </>
}
export default Herro
