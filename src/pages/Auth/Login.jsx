import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "/vite.svg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient"); // UI ke liye rehne do

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔹 Get user saved during signup
    const storedUser = JSON.parse(localStorage.getItem("signupUser"));

    if (!storedUser) {
      alert("No user found. Please sign up first.");
      return;
    }

    // 🔹 Validate ONLY email & password
    if (email === storedUser.email && password === storedUser.password) {
      // 🔹 Save logged-in user (REAL role from signup)
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          name: storedUser.name,
          email: storedUser.email,
          role: storedUser.role,
        })
      );

      // 🔹 Role based redirect (signup role)
      if (storedUser.role === "patient") {
        navigate("/patient/dashboard");
      } else if (storedUser.role === "doctor") {
        navigate("/doctor/dashboard");
      } else if (storedUser.role === "admin") {
        navigate("/admin/dashboard");
      }
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 relative overflow-hidden">
      {/* Floating Gradient Blob */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[500px] h-[500px] bg-gradient-to-tr from-indigo-500/30 via-purple-500/20 to-pink-400/20 rounded-full blur-3xl"></div>
      </motion.div>

      {/* Logo */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-3 mb-10 relative z-10"
      >
        <img src={logo} alt="HealthMate Logo" className="w-10 h-10" />
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          HealthMate
        </h1>
      </motion.div>

      {/* Login Form */}
      <motion.form
        onSubmit={handleLogin}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-md border border-gray-600 p-8 rounded-xl shadow-lg w-96 flex flex-col gap-4 relative z-10"
      >
        <h2 className="text-2xl font-bold text-center text-white">Login</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="border border-gray-500 px-4 py-2 rounded-lg bg-gray-800 text-white"
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border border-gray-500 px-4 py-2 rounded-lg bg-gray-800 text-white"
        />

        {/* Role dropdown UI ke liye rehne do (logic use nahi ho raha) */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border border-gray-500 px-4 py-2 rounded-lg bg-gray-800 text-white"
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
          <option value="admin">Admin</option>
        </select>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-lg shadow-md"
        >
          Login
        </motion.button>

        <p className="text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-indigo-400 hover:underline cursor-pointer"
          >
            Sign up
          </span>
        </p>
      </motion.form>
    </div>
  );
}
