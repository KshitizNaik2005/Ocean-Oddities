// import React from "react";
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import { Outlet } from "react-router-dom";

// export default function DashboardLayout() {
//   return (
//     <div className="flex h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800">
//       <Sidebar />
//       <div className="flex flex-col flex-1 overflow-y-auto">
//         <Navbar />
//         <main className="p-6 flex-1">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }





import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth/login");
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-800">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Navbar onLogout={handleLogout} />
        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
