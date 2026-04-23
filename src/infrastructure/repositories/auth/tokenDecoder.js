import { getAuthCookie } from "./cookies";
import { jwtDecode } from "jwt-decode";
import { cookiesConstants } from "../../../config/constants/cookies.constants";

export function getUserRole() {
  const token = getAuthCookie(cookiesConstants.TOKEN);
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    const roles =
      decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

    if (Array.isArray(roles)) return roles;
    if (typeof roles === "string") return [roles];
    return [];
  } catch (error) {
    console.error("Error al decodificar el token:", error);
    return [];
  }
}
