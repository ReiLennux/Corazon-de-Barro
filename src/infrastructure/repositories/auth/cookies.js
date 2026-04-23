import Cookies from 'js-cookie';
import { cookiesConstants } from '../../../config/constants/cookies.constants';
import { Cookie } from 'lucide-react';

export function setAuthCookies(result) {
  const options = {
    expires: 1, // 1 day
    secure: true,
    sameSite: 'Strict',
  };

  Cookies.set(cookiesConstants.USER_ID, result.user.id.toString(), options);
  Cookies.set(cookiesConstants.TOKEN, result.token, options);
  Cookies.set(cookiesConstants.USER_NAME, result.user.name, options);
  Cookies.set(cookiesConstants.USER_EMAIL, result.user.email, options);
  Cookies.set(cookiesConstants.USER_PHONE_NUMBER, result.user.phoneNumber, options);
  Cookies.set(cookiesConstants.USER_CITY, result.user.city, options);
  Cookies.set(cookiesConstants.USER_STREET, result.user.street, options);
  Cookies.set(cookiesConstants.USER_COUNTRY, result.user.country, options);
  Cookies.set(cookiesConstants.USER_POSTAL_CODE, result.user.postalCode, options);
}

export function clearAuthCookies() {
  Object.values(cookiesConstants).forEach((key) => Cookies.remove(key));
  window.location.href = "/home"; // recarga y navega
}

export function getAuthCookie(key) {
  return Cookies.get(key);
}
