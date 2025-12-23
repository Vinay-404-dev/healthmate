import { motion } from "framer-motion";
import DoctorSidebar from "../../components/sidebars/DoctorSidebar";

export default function DoctorDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="flex">
      <DoctorSidebar />
      <main className="flex-1 p-6 bg-gradient-to-br from-purple-50 via-violet-50 to-purple-100 min-h-screen">
        {/* Header */}
        <motion.div
          className="mb-8 p-6 rounded-xl bg-gradient-to-r from-purple-700 via-violet-600 to-purple-900 shadow-lg text-white"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold">
            Welcome, {user?.name || "Doctor"}
          </h1>
          <p className="text-sm text-violet-200">
            Here’s an overview of your patients and schedule.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {[
            { title: "Patients", value: 20, color: "text-purple-600" },
            { title: "Appointments Today", value: 8, color: "text-violet-600" },
            { title: "Pending Reports", value: 4, color: "text-pink-600" },
          ].map((card, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-lg font-semibold text-gray-700">
                {card.title}
              </h2>
              <p className={`text-3xl font-bold ${card.color} mt-2`}>
                {card.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Today’s Appointments Table */}
        <motion.div
          className="mt-10 bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-bold text-purple-700 px-6 py-4 border-b">
            Today’s Appointments
          </h2>
          <table className="w-full text-left">
            <thead className="bg-gradient-to-r from-purple-700 via-violet-600 to-purple-900 text-white">
              <tr>
                <th className="p-3">Time</th>
                <th className="p-3">Patient</th>
                <th className="p-3">Reason</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-violet-50 transition">
                <td className="p-3">10:00 AM</td>
                <td className="p-3">Ram Kumar</td>
                <td className="p-3">Check-up</td>
                <td className="p-3 text-purple-600 font-semibold">Scheduled</td>
              </tr>
              <tr className="border-b hover:bg-violet-50 transition">
                <td className="p-3">11:30 AM</td>
                <td className="p-3">Priya Sharma</td>
                <td className="p-3">Follow-up</td>
                <td className="p-3 text-green-600 font-semibold">Confirmed</td>
              </tr>
              <tr className="border-b hover:bg-violet-50 transition">
                <td className="p-3">1:00 PM</td>
                <td className="p-3">Amit Verma</td>
                <td className="p-3">Blood Test</td>
                <td className="p-3 text-yellow-600 font-semibold">Pending</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* Pending Reports */}
        <motion.div
          className="mt-10 p-6 rounded-xl bg-gradient-to-r from-purple-100 via-violet-100 to-pink-100 shadow-md"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xl font-bold text-purple-800 mb-4">
            Pending Reports
          </h2>
          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>Blood Test Report - Ram Kumar</li>
            <li>X-Ray Report - Priya Sharma</li>
            <li>MRI Scan - Amit Verma</li>
            <li>ECG - Rohan Gupta</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
