import { FaCalendarCheck, FaFileMedical, FaRobot } from "react-icons/fa";
import PatientSidebar from "../../components/sidebars/PatientSidebar";
import { motion } from "framer-motion";

export default function PatientDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  // Animation Variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="flex">
      <PatientSidebar />
      <main className="flex-1 p-6 bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100 min-h-screen">
        
        {/* Header */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mb-8 p-6 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 shadow-lg text-white"
        >
          <h1 className="text-3xl font-bold">
            Welcome, {user?.name || "Patient"}
          </h1>
          <p className="text-sm text-emerald-100">
            Here’s a summary of your health activities
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <motion.div
            variants={item}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition"
          >
            <FaCalendarCheck className="text-4xl text-emerald-600 mb-4" />
            <h2 className="text-lg font-semibold text-gray-700">Appointments</h2>
            <p className="text-3xl font-bold text-emerald-700 mt-2">5</p>
          </motion.div>

          <motion.div
            variants={item}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition"
          >
            <FaFileMedical className="text-4xl text-teal-600 mb-4" />
            <h2 className="text-lg font-semibold text-gray-700">Medical Records</h2>
            <p className="text-3xl font-bold text-teal-700 mt-2">12</p>
          </motion.div>

          <motion.div
            variants={item}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition"
          >
            <FaRobot className="text-4xl text-cyan-600 mb-4" />
            <h2 className="text-lg font-semibold text-gray-700">AI Suggestions</h2>
            <p className="text-3xl font-bold text-cyan-700 mt-2">3</p>
          </motion.div>
        </motion.div>

        {/* Appointments Table */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-10 bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <h2 className="text-xl font-bold text-emerald-700 px-6 py-4 border-b">
            Upcoming Appointments
          </h2>
          <table className="w-full text-left">
            <thead className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 text-white">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Doctor</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-emerald-50 transition">
                <td className="p-3">20 Sep 2025</td>
                <td className="p-3">Dr. Sharma</td>
                <td className="p-3">Cardiology</td>
                <td className="p-3 text-blue-600 font-semibold">Scheduled</td>
              </tr>
              <tr className="border-b hover:bg-emerald-50 transition">
                <td className="p-3">25 Sep 2025</td>
                <td className="p-3">Dr. Mehta</td>
                <td className="p-3">Dermatology</td>
                <td className="p-3 text-green-600 font-semibold">Confirmed</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* AI Suggestions */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="mt-10 p-6 rounded-xl bg-gradient-to-r from-teal-100 via-emerald-100 to-cyan-100 shadow-md"
        >
          <h2 className="text-xl font-bold text-emerald-800 mb-4">
            AI Health Suggestions
          </h2>
          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>💧 Drink at least 2L of water daily.</li>
            <li>🚶 Walk 30 minutes every morning.</li>
            <li>📱 Reduce screen time before sleep.</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
