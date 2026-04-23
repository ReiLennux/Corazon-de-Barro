import { cookiesConstants } from '../../../config/constants/cookies.constants';
import { getAuthCookie } from '../../repositories/auth/cookies';

const API_URL =import.meta.env.VITE_API_URL+"/dashboard/api/dashboard";
const SUBSCRIPTION_KEY = import.meta.env.VITE_SUBSCRIPTION_KEY;
const TOKEN = getAuthCookie(cookiesConstants.TOKEN);


//#region KPI APIs
export async function getKPITotalSalesApi() {
    try {
        const res = await fetch(`${API_URL}/kpi/totalsales`, {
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
        console.error('Ocurrió un error al enviar la petición de total sales', error);
        throw error;
    }
}

export async function getKPITotalOrdersApi() {
    try {
        const res = await fetch(`${API_URL}/kpi/totalorders`, {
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
    }
    catch (error) {
        console.error('Ocurrió un error al enviar la petición de total orders', error);
        throw error;
    }
}

export async function getKPIPendingOrdersApi() {
    try {
        const res = await fetch(`${API_URL}/kpi/pendingorders`, {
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
        console.error('Ocurrió un error al enviar la petición de pending orders', error);
        throw error;
    }
}

//#endregion

//#region Chart APIs
export async function  getSalesOverTimeApi(startDate, endDate) {
    try {
        const queryParams = new URLSearchParams({});
        if (startDate) queryParams.append('startDate', startDate);
        if (endDate) queryParams.append('endDate', endDate);


        const res = await fetch(`${API_URL}/charts/sales-over-time?${queryParams}`, {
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
        console.error('Ocurrió un error al enviar la petición de sales over time', error);
        throw error;
    }
}
//#endregion

//#region Table
export async function getBestSellersApi(count = 10) {
    try {
        const res = await fetch(`${API_URL}/tables/best-sellers?count=${count}`, {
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
        console.error('Ocurrió un error al enviar la petición de best sellers', error);
        throw error;
    }
}

export async function getTopCustomersApi(count = 10) {
    try {
        const res = await fetch(`${API_URL}/tables/top-customers?count=${count}`, {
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
        console.error('Ocurrió un error al enviar la petición de top customers', error);
        throw error;
    }
}
//#endregion

//#region Activity Feed
export async function getRecentOrdersApi(count = 5) {
    try {
        const res = await fetch(`${API_URL}/activity/recent-orders?count=${count}`, {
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
        console.error('Ocurrió un error al enviar la petición de recent orders', error);
        throw error;
    }
}

export async function getFailedPaymentsApi(count = 5) {
    try {
        const res = await fetch(`${API_URL}/activity/failed-payments?count=${count}`, {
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
        console.error('Ocurrió un error al enviar la petición de failed payments', error);
        throw error;
    }
}
//#endregion