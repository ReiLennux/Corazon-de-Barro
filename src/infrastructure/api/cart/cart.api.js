import { cookiesConstants } from "../../../config/constants/cookies.constants";
import { getAuthCookie } from "../../repositories/auth/cookies";

const API_URL =import.meta.env.VITE_API_URL+"/cart/api/Cart";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);

export async function getCartApi() {
  try {
    const res = await fetch(`${API_URL}/getcart`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
        "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
      },
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      throw new Error(
        errorData?.message ||
          `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`
      );
    }

    return await res.json();
  } catch (error) {
    console.error(
      "Ocurrió un error al enviar la petición para obtener este carrito",
      error
    );
    throw error;
  }
}

export async function patchCartItemApi(payload) {
  const { CartDetailsId, count } = payload;

  if (!CartDetailsId || count === undefined || count === null) {
    throw new Error("Ocurrió un error al enviar la información");
  }

  try {
    const res = await fetch(`${API_URL}/item/${CartDetailsId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
        "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
      },
      body: JSON.stringify({ count }),
    });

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

export async function postRemoveCartItemApi(cartDetailsId) {
  if (cartDetailsId === undefined || cartDetailsId === null) {
    throw new Error("Ocurrió un error al enviar la información");
  }

  try {
    const res = await fetch(
      `${API_URL}/removecart/${cartDetailsId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
          "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
        },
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

export async function postUpsertCartApi(payload) {

  if(!TOKEN) return (window.location.href = "/auth")

  const USER_NAME = getAuthCookie(cookiesConstants.USER_NAME);
  const EMAIL = getAuthCookie(cookiesConstants.USER_EMAIL);
  const PHONE = getAuthCookie(cookiesConstants.USER_PHONE_NUMBER);
  const { productId, count } = payload;

  if (
    !USER_NAME ||
    !EMAIL ||
    !PHONE ||
    !productId ||
    count === undefined ||
    count === null
  ) {
    throw new Error("Ocurrió un error al enviar la información");
  }

const request = JSON.stringify(
    { 
        cartHeader: {
         name: USER_NAME, 
         email: EMAIL, 
         phone: PHONE
        }, 
        cartDetailsDtos: [
            { 
                productId:productId, 
                count:count
            }
        ] 
    }
);

  try {
    const res = await fetch(
      `${API_URL}/upsertcart`,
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
