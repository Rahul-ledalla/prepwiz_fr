import { Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function UserLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow p-6 h-screen sticky top-0 overflow-y-auto">
        <h1 className="text-xl font-bold mb-8">Exam Prep</h1>

        <nav className="space-y-4">
          <a href="/dashboard" className="block hover:text-blue-600">
            Dashboard
          </a>
          <a href="/pib" className="block hover:text-blue-600">
            PIB
          </a>
          <a href="/questions" className="block hover:text-blue-600">
            Answer Writing
          </a>
          <a href="/profile" className="block hover:text-blue-600">
            Profile
          </a>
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
