import { Navigate, Outlet } from "react-router";

const ProtectedRoleBaseRoute = ({ children, allowedRoles = [] }) => {
  const accessToken = localStorage.getItem("accessToken");
  const role = localStorage.getItem("role");

  if (!accessToken) {
    return <Navigate to="/auth/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children || <Outlet />;
};

export default ProtectedRoleBaseRoute;
