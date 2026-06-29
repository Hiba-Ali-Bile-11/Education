
import { Outlet } from "react-router-dom";
import Sidebar from "../component/Sidebar";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen">

      <Sidebar />

      <div className="flex-1 ml-64 p-6">
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardLayout;