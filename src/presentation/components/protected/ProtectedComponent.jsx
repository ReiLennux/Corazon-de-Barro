import { useUserRole } from "../../hooks/useUserRole";

export default function ProtectedComponent({ allowedRoles = [], children }) {
  const role = useUserRole();

  const isAllowed =
    allowedRoles.length === 0 ||
    (Array.isArray(role) && role.some((r) => allowedRoles.includes(r))) ||
    allowedRoles.includes(role);


  if (isAllowed) {
    return <>{children}</>;
  }

  return null;
}
