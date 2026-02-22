import { Outlet, Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function UserLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname.startsWith(path)
      ? "text-blue-600 font-semibold"
      : "text-gray-700";

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow p-6 h-screen sticky top-0 overflow-y-auto">
        <h1 className="text-xl font-bold mb-8">Exam Prep</h1>

        <nav className="space-y-4">
          {/* Dashboard */}
          <Link
            to="/dashboard"
            className={`block hover:text-blue-600 ${isActive("/dashboard")}`}
          >
            Dashboard
          </Link>

          {/* Mock Section */}
          <div className="mt-6 text-xs uppercase text-gray-400 tracking-wide">
            Mock Exams
          </div>

          <Link
            to="/dashboard/mock/list"
            className={`block hover:text-blue-600 ${isActive(
              "/dashboard/mock/list",
            )}`}
          >
            Mock List
          </Link>

          <Link
            to="/dashboard/mock/create"
            className={`block hover:text-blue-600 ${isActive(
              "/dashboard/mock/create",
            )}`}
          >
            Create Mock
          </Link>

          <Link
            to="/dashboard/mock/history"
            className={`block hover:text-blue-600 ${isActive(
              "/dashboard/mock/history",
            )}`}
          >
            History
          </Link>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <span className="font-medium">Welcome, {user?.name}</span>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        <main className="p-6 overflow-y-auto flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
