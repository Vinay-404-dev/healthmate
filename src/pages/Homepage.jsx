import { Link } from "react-router-dom";
import {
  FaUserMd,
  FaCalendarCheck,
  FaRobot,
  FaFileMedical,
  FaQuoteLeft,
} from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import logo from "/vite.svg";

export default function Homepage() {
  const { scrollY } = useScroll();

  // Parallax blobs
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-10 left-10 w-72 h-72 bg-purple-300/40 rounded-full blur-3xl z-0"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/40 rounded-full blur-3xl z-0"
      />

      {/* Main Content */}
      <div className="relative z-10 bg-gradient-to-br from-sky-50 via-indigo-50 to-violet-100">
        {/* Navbar */}
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between px-10 py-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-xl"
        >
          <Link to="/" className="flex items-center gap-3">
            <motion.img
              src={logo}
              alt="HealthMate Logo"
              className="w-10 h-10 drop-shadow-md"
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            />
            <h1 className="text-2xl font-bold text-white tracking-wide">
              HealthMate
            </h1>
          </Link>

          <nav className="flex items-center gap-8 font-medium">
            {[
              { name: "Login", path: "/login" },
              { name: "Sign Up", path: "/signup" },
            ].map((link, idx) => (
              <motion.div key={idx} className="relative group">
                <Link
                  to={link.path}
                  className="text-white hover:text-yellow-200 transition"
                >
                  {link.name}
                </Link>
                <motion.span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-yellow-200 group-hover:w-full transition-all duration-300" />
              </motion.div>
            ))}
          </nav>
        </motion.header>

        {/* Hero Section */}
        <main className="flex flex-1 flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
          <motion.div
            className="flex flex-col gap-6 max-w-xl"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                Smarter Healthcare,
              </span>
              <br />
              <span className="bg-gradient-to-r from-pink-500 via-yellow-400 to-indigo-600 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
                Better Decisions
              </span>
            </h2>

            <p className="text-gray-600 text-lg">
              Your all-in-one solution for managing appointments, medical
              records, and AI-powered health insights with ease.
            </p>

            <div className="flex gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-500 hover:from-pink-500 hover:to-yellow-500"
                >
                  Get Started
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/login"
                  className="bg-white text-indigo-700 border border-indigo-200 px-6 py-3 rounded-full shadow transition-all duration-500 hover:bg-gradient-to-r hover:from-yellow-200 hover:to-pink-200 hover:text-gray-900"
                >
                  Login
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Logo */}
          <motion.div
            className="mt-10 md:mt-0 flex flex-col items-center md:pl-12 text-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.img
              src={logo}
              alt="HealthMate Logo"
              className="w-[280px] md:w-[360px] drop-shadow-2xl"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.p
              className="mt-4 text-xl font-semibold bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              Your Health, Our Priority
            </motion.p>
          </motion.div>
        </main>

        {/* Features */}
        <section className="py-16 bg-gradient-to-r from-white via-indigo-50 to-purple-50">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-indigo-700 mb-12">
              Why Choose HealthMate?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  icon: (
                    <FaCalendarCheck className="text-4xl text-indigo-600 mx-auto mb-4 animate-pulse-glow" />
                  ),
                  title: "Easy Appointments",
                  text: "Book and manage appointments with just a few clicks.",
                },
                {
                  icon: (
                    <FaFileMedical className="text-4xl text-green-600 mx-auto mb-4 animate-pulse-glow" />
                  ),
                  title: "Medical Records",
                  text: "Securely store and access your medical history anytime.",
                },
                {
                  icon: (
                    <FaRobot className="text-4xl text-purple-600 mx-auto mb-4 animate-pulse-glow" />
                  ),
                  title: "AI Suggestions",
                  text: "Get health tips and insights powered by AI.",
                },
                {
                  icon: (
                    <FaUserMd className="text-4xl text-pink-600 mx-auto mb-4 animate-pulse-glow" />
                  ),
                  title: "Verified Doctors",
                  text: "Consult only with trusted and verified doctors.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                  {item.icon}
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-gradient-to-r from-sky-50 via-indigo-50 to-violet-50">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-indigo-700 mb-12">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Sign Up",
                  text: "Create your free account as a patient, doctor, or admin.",
                  color: "bg-indigo-500",
                },
                {
                  step: "2",
                  title: "Book & Manage",
                  text: "Schedule appointments and upload medical records securely.",
                  color: "bg-purple-600",
                },
                {
                  step: "3",
                  title: "Get Insights",
                  text: "Receive personalized health tips powered by AI.",
                  color: "bg-pink-500",
                },
              ].map((item) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ scale: 1.08, y: -8 }}
                  className="p-6"
                >
                  <div
                    className={`w-16 h-16 mx-auto flex items-center justify-center rounded-full ${item.color} text-white text-2xl font-bold mb-4`}
                  >
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-gray-600 text-sm mt-2">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-indigo-700 mb-12">
              What People Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Ram Kumar",
                  role: "Patient",
                  text: "HealthMate made it so easy to manage my appointments!",
                  color: "from-indigo-50",
                  icon: "text-indigo-600",
                  glow: "shadow-[0_0_20px_rgba(99,102,241,0.7)]",
                },
                {
                  name: "Dr. Sharma",
                  role: "Doctor",
                  text: "I can now manage all my patients and appointments in one place.",
                  color: "from-purple-50",
                  icon: "text-green-600",
                  glow: "shadow-[0_0_20px_rgba(147,51,234,0.7)]",
                },
                {
                  name: "Admin User",
                  role: "Administrator",
                  text: "Finally a platform that connects patients, doctors, and admins seamlessly.",
                  color: "from-pink-50",
                  icon: "text-pink-600",
                  glow: "shadow-[0_0_20px_rgba(236,72,153,0.7)]",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: item.glow,
                  }}
                  className={`bg-gradient-to-br ${item.color} to-white p-6 rounded-xl shadow-md transition`}
                >
                  <FaQuoteLeft className={`text-2xl ${item.icon} mb-4`} />
                  <p className="text-gray-700 italic">“{item.text}”</p>
                  <h4 className="mt-4 font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">
            Join 1000+ users already on HealthMate
          </h2>
          <p className="mb-6 text-lg">Your health journey starts here.</p>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Link
              to="/signup"
              className="bg-white text-indigo-700 px-6 py-3 rounded-full shadow-lg hover:bg-gray-100 transition font-semibold"
            >
              Sign Up Now
            </Link>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 shadow-inner text-gray-700 text-sm py-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-4">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-indigo-700">HealthMate</span>.
              All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="#" className="hover:text-indigo-600 transition">
                About
              </Link>
              <Link to="#" className="hover:text-indigo-600 transition">
                Contact
              </Link>
              <Link to="#" className="hover:text-indigo-600 transition">
                Privacy Policy
              </Link>
            </div>
            <p className="text-gray-500 italic">
              Built with ❤️ by Team HealthMate
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
