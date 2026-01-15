import React from "react";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  UploadIcon,
  CpuIcon,
  FishIcon,
  FileTextIcon,
} from "lucide-react";

export default function Sidebar() {
  const links = [
    { to: "/dash", label: "Dashboard", icon: <HomeIcon size={18} /> },
    { to: "/dash/upload", label: "Data Upload", icon: <UploadIcon size={18} /> },
    { to: "/dash/predictions", label: "Predictions", icon: <CpuIcon size={18} /> },
    { to: "/dash/classification", label: "Classification", icon: <FishIcon size={18} /> },
    { to: "/dash/reports", label: "Reports", icon: <FileTextIcon size={18} /> },
  ];

  return (
    <aside className="h-screen w-64 bg-white/10 backdrop-blur-xl border-r border-white/20 flex flex-col shadow-lg">
      <div className="p-6 text-white font-bold text-xl">🌐 Navigation</div>

      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300 
              ${isActive ? "bg-marine-600 text-white shadow-md" : "text-white/80 hover:bg-white/20"}`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 text-xs text-white/60">© 2025 Ocean Project</div>
    </aside>
  );
}
