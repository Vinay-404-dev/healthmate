import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaUserMd,
  FaCalendarCheck,
  FaFileMedical,
  FaRobot,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/vite.svg";

export default function PatientSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  // Get first letter for profile avatar
  const avatarLetter = user?.name ? user.name.charAt(0).toUpperCase() : "G";

  return (
    <motion.div
      animate={{ width: isOpen ? 256 : 80 }}
      transition={{ duration: 0.3, type: "tween" }}
      className="h-screen bg-gradient-to-b from-emerald-600 via-teal-600 to-emerald-800 text-white flex flex-col shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <img src={logo} alt="HealthMate Logo" className="w-8 h-8" />
              <h1 className="text-lg font-bold">HealthMate</h1>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white text-lg"
        >
          <FaBars />
        </button>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-lg mx-3 mb-6">
        {/* Avatar with first letter */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-white bg-emerald-700 font-bold text-lg">
          {avatarLetter}
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="font-semibold">{user?.name || "Guest"}</h3>
              <p className="text-sm text-gray-200">Patient</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Menu */}
      <nav className="flex-1">
        {[
          {
            to: "/patient/dashboard",
            icon: <FaUserMd />,
            label: "Dashboard",
          },
          {
            to: "/patient/appointments",
            icon: <FaCalendarCheck />,
            label: "Appointments",
          },
          {
            to: "/patient/records",
            icon: <FaFileMedical />,
            label: "Medical Records",
          },
          { to: "/chatbot", icon: <FaRobot />, label: "AI Chatbot" },
        ].map((item, idx) => (
          <Link
            key={idx}
            to={item.to}
            className={`flex items-center gap-3 px-4 py-3 ${
              location.pathname === item.to
                ? "bg-white/20"
                : "hover:bg-white/10"
            }`}
          >
            {item.icon}
            <AnimatePresence>
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg w-full justify-center"
        >
          <FaSignOutAlt />
          <AnimatePresence>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}
