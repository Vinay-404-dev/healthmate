import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children, role }) {
  return (
    <div className="flex">
      {/* Sidebar with role */}
      <Sidebar role={role} />
      
      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-100 min-h-screen">
        {children}
      </main>
    </div>
  );
}
