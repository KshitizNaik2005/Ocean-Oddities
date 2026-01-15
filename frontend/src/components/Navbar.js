// import React from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20 px-6 py-3 flex items-center justify-between shadow-md">
//       {/* Logo */}
//       <Link to="/" className="flex items-center gap-2">
//         <span className="text-2xl">🌊</span>
//         <h1 className="text-lg font-bold text-white">Ocean Platform</h1>
//       </Link>

//       {/* Right Side */}
//       <div className="flex items-center gap-6">
//         <Link
//           to="/auth/login"
//           className="px-4 py-2 text-sm bg-marine-600 hover:bg-marine-700 rounded-lg text-white shadow hover:scale-105 transition"
//         >
//           Login
//         </Link>
//         <Link
//           to="/auth/signup"
//           className="px-4 py-2 text-sm bg-white/20 hover:bg-white/30 rounded-lg text-white shadow hover:scale-105 transition"
//         >
//           Sign Up
//         </Link>
//       </div>
//     </nav>
//   );
// }



import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-lg border-b border-white/20 px-6 py-3 flex items-center justify-between shadow-md">
      {/* Logo */}
      <Link to="/" className="flex items-center">
        <img src="/logo.png" alt="Ocean Oddities" className="h-16 w-16 rounded" />
      </Link>

      {/* Right Side */}
      <div className="flex items-center gap-6">
        {!user ? (
          <>
            <Link
              to="/auth/login"
              className="px-4 py-2 text-sm bg-marine-600 hover:bg-marine-700 rounded-lg text-white shadow hover:scale-105 transition"
            >
              Login
            </Link>
            <Link
              to="/auth/signup"
              className="px-4 py-2 text-sm bg-white/20 hover:bg-white/30 rounded-lg text-white shadow hover:scale-105 transition"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <>
            <span className="text-white text-sm">
              👋 Welcome, <strong>{user.name || user.email}</strong>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 rounded-lg text-white shadow hover:scale-105 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
