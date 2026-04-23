import { cookiesConstants } from "../../../config/constants/cookies.constants";
import { getAuthCookie } from "../../repositories/auth/cookies";

const API_URL =import.meta.env.VITE_API_URL+"/products/api/Product" ;
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);


export async function ProductsApi(params) {    
    
    try {
        const token = getAuthCookie(cookiesConstants.TOKEN);
        
        const res = await fetch(`${API_URL}/paged?${params}`, {
        method: "GET",
        headers: { "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`,
             "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY,
         },
        });
    
        if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message ||  `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }
        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de sesion', error);
        throw error;
    }
}