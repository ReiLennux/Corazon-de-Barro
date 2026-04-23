import { cookiesConstants } from '../../../config/constants/cookies.constants';
import { getAuthCookie } from '../../repositories/auth/cookies';

const API_URL =import.meta.env.VITE_API_URL+"/order/api/Order";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);


export async function getOrderState(orderId) {
    try {
        const res = await fetch(`${API_URL}/${orderId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
                "Authorization": `Bearer ${TOKEN}`,

            },
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => null);
            throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de producto por id', error);
        throw error;
    }
}

export async function getOrders() {
    try {
        const res = await fetch(`${API_URL}/my-orders`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
                "Authorization": `Bearer ${TOKEN}`,

            },
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => null);
            throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de producto por id', error);
        throw error;
    }
}


export async function postCreateOrder() {

  if(!TOKEN) return (window.location.href = "/auth")

  const USER_NAME = getAuthCookie(cookiesConstants.USER_NAME);
  const EMAIL = getAuthCookie(cookiesConstants.USER_EMAIL);
  const PHONE = getAuthCookie(cookiesConstants.USER_PHONE_NUMBER);
  const STREET = getAuthCookie(cookiesConstants.USER_STREET);
  const CITY = getAuthCookie(cookiesConstants.USER_CITY);
  const POSTAL_CODE = getAuthCookie(cookiesConstants.USER_POSTAL_CODE);

  if (
    !USER_NAME ||
    !EMAIL ||
    !PHONE ||
    !STREET ||
    !CITY ||
    !POSTAL_CODE
  ) {
    throw new Error("Ocurrió un error al enviar la información");
  }

const request = JSON.stringify(
    { 
        shippingName: USER_NAME,
        shippingPhone: PHONE,
        shippingEmail: EMAIL,
        shippingAddress: STREET,
        shippingCity: CITY,
        shippingPostalCode: POSTAL_CODE,
    }
);

  try {
    const res = await fetch(
      `${API_URL}/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
          "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
        },
        body: request
      }
    );

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(
        errorData?.message ||
          `Ocurrió un error en la petición (${res.status}). Por favor intente de nuevo o contacte al equipo de soporte.`
      );
    }

    return await res.json();
  } catch (error) {
    console.error("Ocurrió un error al actualizar el ítem del carrito:", error);
    throw error;
  }

}


