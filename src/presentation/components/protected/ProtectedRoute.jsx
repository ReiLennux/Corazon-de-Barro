import { Navigate } from "react-router-dom";
import { useUserRole } from "../../hooks/useUserRole";

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const role = useUserRole();

  if (role === null || (Array.isArray(role) && role.length === 0)) {
    return <></>;
  }

  let isAllowed = false;

  if (Array.isArray(role)) {
    isAllowed = role.some((r) => allowedRoles.includes(r));
  } else {
    isAllowed = allowedRoles.includes(role);
  }

  if (!isAllowed) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}
