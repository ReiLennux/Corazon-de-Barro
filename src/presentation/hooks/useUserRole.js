import { getUserRole } from "../../infrastructure/repositories/auth/tokenDecoder";
import { useEffect, useState } from "react";

export function useUserRole() {
  const [role, setRole] = useState([]);

  useEffect(() => {
    setRole(getUserRole());
  }, []);

  return role;
}
