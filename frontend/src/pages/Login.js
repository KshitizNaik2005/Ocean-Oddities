// import React from "react";
// import { Link } from "react-router-dom";

// export default function Login() {
//   return (
//     <div>
//       <h1 className="text-2xl font-bold text-center text-white mb-6">Sign In</h1>
//       <form className="space-y-4">
//         <div>
//           <label className="block text-sm text-white">Email</label>
//           <input
//             type="email"
//             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-marine-300"
//             placeholder="you@example.com"
//           />
//         </div>
//         <div>
//           <label className="block text-sm text-white">Password</label>
//           <input
//             type="password"
//             className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-marine-300"
//             placeholder="********"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full py-2 bg-marine-600 hover:bg-marine-700 rounded-lg text-white font-semibold transition"
//         >
//           Sign In
//         </button>
//       </form>

//       <p className="text-center text-white mt-4">
//         Don’t have an account?{" "}
//         <Link to="/auth/signup" className="underline hover:text-marine-300">
//           Sign Up
//         </Link>
//       </p>
//     </div>
//   );
// }





import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Login successful! 🚀 Redirecting...");
        localStorage.setItem("token", data.token); // save JWT
        setTimeout(() => navigate("/dash"), 500); // go to Dashboard
      } else {
        setMessage(data.message || "Login failed ❌");
      }
    } catch (err) {
      console.error(err);
      setMessage("Something went wrong ❌");
    }
  };

  return (
    <div>
      <div className="flex justify-center mb-4">
        <img src="/logo.png" alt="Ocean Oddities" className="h-20 w-20 rounded" />
      </div>
      <h1 className="text-2xl font-bold text-center text-white mb-6">Sign In</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-white">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-marine-300"
            placeholder="Enter your email"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-white">Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-marine-300"
            placeholder="********"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full py-2 bg-marine-600 hover:bg-marine-700 rounded-lg text-white font-semibold transition"
        >
          Sign In
        </button>
      </form>

      {message && <p className="text-center text-yellow-400 mt-4">{message}</p>}

      <p className="text-center text-white mt-4">
        Don’t have an account?{" "}
        <Link to="/auth/signup" className="underline hover:text-marine-300">
          Sign Up
        </Link>
      </p>
    </div>
  );
}
