
import Sidebar from "../component/Sidebar";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            📊 Admin Dashboard
          </h1>
          <p className="text-gray-500">
            Welcome back!
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <p>Total Courses</p>
            <h2 className="text-2xl font-bold text-blue-600">120</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p>Students</p>
            <h2 className="text-2xl font-bold text-indigo-600">1540</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p>Revenue</p>
            <h2 className="text-2xl font-bold text-green-600">$12,300</h2>
          </div>

        </div>

        {/* CONTENT */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-bold mb-2">Recent Activity</h2>
          <p>✔ New course added</p>
          <p>✔ Course updated</p>
          <p>✔ Students registered</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;