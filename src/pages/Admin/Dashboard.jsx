import { motion } from "framer-motion";
import AdminSidebar from "../../components/sidebars/AdminSidebar";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 p-6 bg-gradient-to-br from-slate-100 via-gray-100 to-orange-50 min-h-screen">
        {/* Header */}
        <motion.div
          className="mb-8 p-6 rounded-xl bg-gradient-to-r from-slate-900 via-gray-800 to-black shadow-lg text-white"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold">
            Welcome, {user?.name || "Admin"}
          </h1>
          <p className="text-sm text-orange-400">Central Control Panel</p>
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
            { title: "Users", value: 150, color: "text-orange-600", border: "border-orange-500" },
            { title: "Doctors Verified", value: 45, color: "text-green-600", border: "border-green-500" },
            { title: "Pending Approvals", value: 6, color: "text-yellow-600", border: "border-yellow-500" },
          ].map((card, idx) => (
            <motion.div
              key={idx}
              className={`bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition border-t-4 ${card.border}`}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-lg font-semibold text-gray-700">{card.title}</h2>
              <p className={`text-3xl font-bold ${card.color} mt-2`}>{card.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Users */}
        <motion.div
          className="mt-10 bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-bold text-slate-900 px-6 py-4 border-b">
            Recent User Registrations
          </h2>
          <table className="w-full text-left">
            <thead className="bg-gradient-to-r from-slate-900 via-gray-800 to-black text-orange-400">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Role</th>
                <th className="p-3">Email</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-orange-50 transition">
                <td className="p-3">Ram Kumar</td>
                <td className="p-3">Patient</td>
                <td className="p-3">ram@example.com</td>
                <td className="p-3">20 Sep 2025</td>
              </tr>
              <tr className="border-b hover:bg-orange-50 transition">
                <td className="p-3">Dr. Sharma</td>
                <td className="p-3">Doctor</td>
                <td className="p-3">sharma@example.com</td>
                <td className="p-3">18 Sep 2025</td>
              </tr>
            </tbody>
          </table>
        </motion.div>

        {/* Pending Verifications */}
        <motion.div
          className="mt-10 p-6 rounded-xl bg-gradient-to-r from-orange-50 via-gray-100 to-slate-100 shadow-md"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Pending Doctor Verifications
          </h2>
          <ul className="list-disc pl-6 text-gray-800 space-y-2">
            <li>Dr. Mehta – Dermatology</li>
            <li>Dr. Verma – Cardiology</li>
            <li>Dr. Rani – Pediatrics</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}
