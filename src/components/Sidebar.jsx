/*
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUserMd,
  FaCalendarCheck,
  FaFileMedical,
  FaRobot,
  FaUsers,
  FaUserShield,
  FaBars,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar({ role = "patient" }) {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  // Menus based on role
  const menus = {
    patient: [
      { name: "Dashboard", path: "/patient/dashboard", icon: <FaUserMd /> },
      { name: "Appointments", path: "/patient/appointments", icon: <FaCalendarCheck /> },
      { name: "Medical Records", path: "/patient/records", icon: <FaFileMedical /> },
      { name: "AI Chatbot", path: "/chatbot", icon: <FaRobot /> },
    ],
    doctor: [
      { name: "Dashboard", path: "/doctor/dashboard", icon: <FaUserMd /> },
      { name: "My Patients", path: "/doctor/patients", icon: <FaUsers /> },
      { name: "Appointments", path: "/doctor/appointments", icon: <FaCalendarCheck /> },
    ],
    admin: [
      { name: "Dashboard", path: "/admin/dashboard", icon: <FaUserShield /> },
      { name: "Verify Doctors", path: "/admin/verify", icon: <FaUserMd /> },
      { name: "Manage Users", path: "/admin/users", icon: <FaUsers /> },
    ],
  };

  const menuItems = menus[role] || [];

  return (
    <div
      className={`h-screen ${
        isOpen ? "w-64" : "w-20"
      } bg-gradient-to-b from-indigo-700 via-blue-600 to-indigo-900 text-white flex flex-col transition-all duration-300 shadow-xl`}
    >
      {/* Header with toggle */}
      <div className="flex items-center justify-between p-4">
        <h1 className={`text-xl font-bold transition-all duration-300 ${!isOpen && "hidden"}`}>
          HealthMate
        </h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white hover:text-gray-300 text-xl"
        >
          <FaBars />
        </button>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-lg mx-3 mb-6">
        <img
          src="https://via.placeholder.com/40"
          alt="profile"
          className="w-10 h-10 rounded-full border-2 border-white"
        />
        {isOpen && (
          <div>
            <h3 className="font-semibold">Vinay</h3>
            <p className="text-sm text-gray-200 capitalize">{role}</p>
          </div>
        )}
      </div>

      {/* Menu Items */}
      <nav className="flex-1">
        {menuItems.map((item, index) => {
          const active = location.pathname === item.path;
          return (
            <Link
              to={item.path}
              key={index}
              className={`flex items-center gap-3 px-4 py-3 mx-2 my-2 rounded-lg transition-all ${
                active
                  ? "bg-white/20 border-l-4 border-yellow-400"
                  : "hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {isOpen && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4">
        <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg w-full justify-center">
          <FaSignOutAlt />
          {isOpen && "Logout"}
        </button>
      </div>
    </div>
  );
}
*/
