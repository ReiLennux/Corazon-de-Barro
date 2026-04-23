import { cookiesConstants } from '../../../config/constants/cookies.constants';
import { getAuthCookie } from '../../repositories/auth/cookies';


const API_URL =import.meta.env.VITE_API_URL+"/products/api/Product";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);

export async function getMyProductsApi(CategoryId, RegionId, Search, Page, PageSize) {
    try {
        const queryParams = new URLSearchParams();
        if (CategoryId) queryParams.append('CategoryId', CategoryId);
        if (RegionId) queryParams.append('RegionId', RegionId);
        if (Search) queryParams.append('Search', Search);
        if (Page) queryParams.append('Page', Page);
        if (PageSize) queryParams.append('PageSize', PageSize);

        const res = await fetch(`${API_URL}/my-products?${queryParams}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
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
        console.error('Ocurrió un error al enviar la petición de productos', error);
        throw error;
    }

}

export async function getProductByIdApi(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY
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

export async function postProductApi(product) {
    const { name, description, categoryId, regionId, isActive, price, stock, images } = product;
    if (
        !name?.trim() ||
        !description?.trim() ||
        categoryId == null ||
        regionId == null ||
        isActive === undefined ||
        price === undefined ||
        stock === undefined 
    ) {
        throw new Error("Todos los campos son requeridos");
    }

    if(!images || images.length === 0) throw new Error("Debes subir al menos una imagen del producto")

    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    formData.append("CategoryId", categoryId);
    formData.append("RegionId", regionId);
    formData.append("IsActive", isActive);
    formData.append("Price", price);
    formData.append("Stock", stock);

    images.forEach((file) => {
        formData.append("Images", file);
    });

    try {
        const res = await fetch(`${API_URL}/create`, {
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


export async function putProductApi(product) {
    const { name, description, price, stock, categoryId, regionId, isActive } = product;
    if (
        !name?.trim() ||
        !description?.trim() ||
        categoryId == null ||
        regionId == null ||
        isActive === undefined ||
        price === undefined ||
        stock === undefined
    ) {
        throw new Error("Todos los campos son requeridos");
    }

    try {
        const res = await fetch(`${API_URL}/update`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
                "Authorization": `Bearer ${TOKEN}`,
            },
            body: JSON.stringify( product ),
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => null);
            throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de actualización de producto', error);
        throw error;
    }
}

export async function deleteProductApi(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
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

