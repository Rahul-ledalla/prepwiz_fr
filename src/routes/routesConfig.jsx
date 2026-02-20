import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../layouts/UserLayout";

import LandingPage from "../pages/LandingPage";
import Login from "../pages/Login";
import SignupPage from "../pages/SignupPage";

import AdminDashboard from "../pages/admin/dashboard/Dashboard";
import UsersPage from "../pages/admin/users/UsersPage";
import ExamsPage from "../pages/admin/exams/ExamsPage";
import PapersPage from "../pages/admin/exams/PapersPage";
import QuestionsPage from "../pages/admin/questions/QuestionsPage";

import UserDashboard from "../pages/user/Dashboard";
import PromptsPage from "../pages/admin/prompts/PromptsPage";
import SystemConfigPage from "../pages/admin/system/SystemConfigPage";

export const routes = [
  {
    path: "/",
    element: <LandingPage />,
    public: true,
  },

  {
    path: "/login",
    element: <Login />,
    public: true,
  },

  {
    path: "/signup",
    element: <SignupPage />,
    public: true,
  },

  {
    path: "/admin",
    element: <AdminLayout />,
    roles: ["admin"],
    children: [
      { path: "", element: <AdminDashboard /> },
      { path: "dashboard", element: <AdminDashboard /> },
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
    roles: ["user"],
    children: [{ path: "", element: <UserDashboard /> }],
  },
];
