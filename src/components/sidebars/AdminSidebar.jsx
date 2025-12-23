import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserShield, FaUserMd, FaUsers, FaSignOutAlt, FaBars } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import logo from "/vite.svg";

export default function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  // First letter avatar
  const avatarLetter = user?.name ? user.name.charAt(0).toUpperCase() : "A";

  return (
    <motion.div
      animate={{ width: isOpen ? 256 : 80 }}
      transition={{ duration: 0.3, type: "tween" }}
      className="h-screen bg-gradient-to-b from-slate-900 via-gray-800 to-black text-white flex flex-col shadow-2xl"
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
        <button onClick={() => setIsOpen(!isOpen)} className="text-white text-lg">
          <FaBars />
        </button>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-lg mx-3 mb-6">
        {/* Avatar with first letter */}
        <div className="w-10 h-10 flex items-center justify-center rounded-full border-2 border-orange-400 bg-orange-700 font-bold text-lg">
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
              <h3 className="font-semibold">{user?.name || "Admin"}</h3>
              <p className="text-sm text-gray-300">Admin</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Menu */}
      <nav className="flex-1">
        {[
          { to: "/admin/dashboard", icon: <FaUserShield className="text-orange-400" />, label: "Dashboard" },
          { to: "/admin/verify", icon: <FaUserMd className="text-orange-400" />, label: "Verify Doctors" },
          { to: "/admin/users", icon: <FaUsers className="text-orange-400" />, label: "Manage Users" },
        ].map((item, idx) => (
          <Link
            key={idx}
            to={item.to}
            className={`flex items-center gap-3 px-4 py-3 ${
              location.pathname === item.to ? "bg-orange-600/20" : "hover:bg-white/10"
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
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-lg w-full justify-center"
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
