
const API_URL =import.meta.env.VITE_API_URL+"/auth/api/Auth";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;

export async function loginApi(credentials) {    
    const {userName, password} = credentials;

    if (!userName || !password) {
        throw new Error("El correo y la contraseña son obligatorios");
    }
    
    try {
        const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY
         },
        body: JSON.stringify(credentials),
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

export async function registerApi(request) {

    const {email, password, name, phoneNumber, city, street, country, postalCode } = request;

    if (!email || !password || !name || !phoneNumber || !city || !street || !country || !postalCode) {
        throw new Error("Todos los campos son obligatorios");
    }

    try {
        const res = await fetch(`${API_URL}/register-user`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Ocp-Apim-Subscription-Key": SUBSCRIPTION_KEY
         },
        body: JSON.stringify(request),
        });
    
        if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || `Ocurrió un error en la petición ${res.status}. Por favor intente de nuevo o contacte al equipo de soporte.`);
        }

        return await res.json();
    } catch (error) {
        console.error('Ocurrió un error al enviar la petición de registro', error);
        throw error;
    }
}