import { Outlet, NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 h-screen sticky top-0 overflow-y-auto">
        <h1 className="text-xl font-bold mb-8">Exam Admin</h1>

        <nav className="space-y-3">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/users" className={linkClass}>
            Users
          </NavLink>

          <NavLink to="/admin/exams" className={linkClass}>
            Exams
          </NavLink>

          <NavLink to="/admin/questions" className={linkClass}>
            Questions
          </NavLink>

          <NavLink to="/admin/mocks" className={linkClass}>
            Mocks
          </NavLink>

          <NavLink to="/admin/prompts" className={linkClass}>
            Prompts
          </NavLink>

          <NavLink to="/admin/system" className={linkClass}>
            System Config
          </NavLink>
        </nav>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-20">
          <span className="font-medium">Welcome, {user?.name}</span>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        {/* Page Content */}
        <main className="p-6 overflow-y-auto flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
