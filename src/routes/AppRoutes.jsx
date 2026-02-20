import { Routes, Route } from "react-router-dom";
import { routes } from "./routesConfig";
import ProtectedRoute from "./ProtectedRoutes";

function renderRoutes(routeList) {
  return routeList.map((route, index) => {
    if (route.public) {
      return <Route key={index} path={route.path} element={route.element} />;
    }

    return (
      <Route
        key={index}
        path={route.path}
        element={
          <ProtectedRoute allowedRoles={route.roles}>
            {route.element}
          </ProtectedRoute>
        }
      >
        {route.children &&
          route.children.map((child, i) => (
            <Route key={i} path={child.path} element={child.element} />
          ))}
      </Route>
    );
  });
}

export default function AppRoutes() {
  return <Routes>{renderRoutes(routes)}</Routes>;
}
