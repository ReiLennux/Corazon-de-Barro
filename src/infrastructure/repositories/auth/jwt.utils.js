import { getAuthCookie } from "./cookies";
import { jwtDecode } from "jwt-decode";
import { cookiesConstants } from "../../../config/constants/cookies.constants";

export function getUserRole() {
  const token = getAuthCookie(cookiesConstants.TOKEN);
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded.roles || null;
  } catch {
    return null;
  }
}
