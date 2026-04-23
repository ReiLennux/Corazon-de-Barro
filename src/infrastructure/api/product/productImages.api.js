import { cookiesConstants } from '../../../config/constants/cookies.constants';
import { getAuthCookie } from '../../repositories/auth/cookies';


const API_URL =import.meta.env.VITE_API_URL+"/products/api/ProductImage";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);


export async function getProductImagesApi(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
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

export async function postProductImageApi(productId, image) {


    if (productId == null || !image) {
        throw new Error("Todos los campos son requeridos");
    }

    const formData = new FormData();
    formData.append("formFile", image);

    try {
        const res = await fetch(`${API_URL}/upload?productId=${productId}`, {
            method: "POST",
            headers: {
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
                "Authorization": `Bearer ${TOKEN}`,
            },
            body: formData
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
        console.error("Ocurrió un error al enviar la petición de creación de producto", error);
        throw error;
    }
}

export async function postSetPrimaryImageApi(productId, imageId) {
    try {
        const queryParams = new URLSearchParams();
        if (imageId) queryParams.append('imageId', imageId);
        if (productId) queryParams.append('productId', productId);

        const res = await fetch(`${API_URL}/set-primary?${queryParams}`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${TOKEN}`,
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
            },
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => null);
            throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de productos', error);
        throw error;
    }
}

export async function deleteProductImageApi(imageId) {
    try {
        const res = await fetch(`${API_URL}/${imageId}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${TOKEN}`,
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY
            },
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => null);
            throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de eliminación de producto', error);
        throw error;
    }
}


