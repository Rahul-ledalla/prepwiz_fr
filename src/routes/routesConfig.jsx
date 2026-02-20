import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../layouts/UserLayout";

import Login from "../pages/Login";

import AdminDashboard from "../pages/admin/Dashboard";
import UsersPage from "../pages/admin/users/UsersPage";
import ExamsPage from "../pages/admin/exams/ExamsPage";
import PapersPage from "../pages/admin/exams/PapersPage";
import QuestionsPage from "../pages/admin/questions/QuestionsPage";

import UserDashboard from "../pages/user/Dashboard";
import PromptsPage from "../pages/admin/prompts/PromptsPage";
import SystemConfigPage from "../pages/admin/system/SystemConfigPage";

export const routes = [
  {
    path: "/login",
    element: <Login />,
    public: true,
  },

  {
    path: "/admin",
    element: <AdminLayout />,
    roles: ["admin"],
    children: [
      { path: "", element: <AdminDashboard /> },
      { path: "users", element: <UsersPage /> },
      { path: "exams", element: <ExamsPage /> },
      { path: "exams/:examId/papers", element: <PapersPage /> },
      { path: "questions", element: <QuestionsPage /> },
      {
        path: "prompts",
        element: <PromptsPage />,
      },
      { path: "system", element: <SystemConfigPage /> },
    ],
  },

  {
    path: "/dashboard",
    element: <UserLayout />,
    roles: ["admin", "user"],
    children: [{ path: "", element: <UserDashboard /> }],
  },
];
