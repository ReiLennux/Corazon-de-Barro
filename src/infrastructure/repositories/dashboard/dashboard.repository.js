import {
    getKPITotalSalesApi,
    getKPITotalOrdersApi,
    getKPIPendingOrdersApi,
    getSalesOverTimeApi,
    getBestSellersApi,
    getTopCustomersApi,
    getRecentOrdersApi,
    getFailedPaymentsApi
} from '../../api/dashboard/dashboard.api.js';

export const dashboardRepository = {
    
    getKPITotalSales: async () => {
        const response = await getKPITotalSalesApi();
        if (!response) {
            throw new Error("Error al obtener las ventas totales");
        }
        return response;
    },
    getKPITotalOrders: async () => {
        const response = await getKPITotalOrdersApi();
        if (!response) {
            throw new Error("Error al obtener el total de órdenes");
        }
        return response;
    },
    getKPIPendingOrders: async () => {
        const response = await getKPIPendingOrdersApi();
        if (!response) {
            throw new Error("Error al obtener las órdenes pendientes");
        }
        return response;
    },
    getSalesOverTime: async (startDate, endDate) => {
        const response = await getSalesOverTimeApi(startDate, endDate);
        if (!response) {
            throw new Error("Error al obtener las ventas a lo largo del tiempo");
        }
        return response;
    },
    getBestSellers: async (count) => {
        const response = await getBestSellersApi(count);
        if (!response) {
            throw new Error("Error al obtener los mejores vendedores");
        }
        return response;
    },
    getTopCustomers: async (count) => {
        const response = await getTopCustomersApi(count);
        if (!response) {
            throw new Error("Error al obtener los mejores clientes");
        }
        return response;
    },
    getRecentOrders: async (count) => {
        const response = await getRecentOrdersApi(count);
        if (!response) {
            throw new Error("Error al obtener las órdenes recientes");
        }
        return response;
    },
    getFailedPayments: async (count) => {
        const response = await getFailedPaymentsApi(count);
        if (!response) {
            throw new Error("Error al obtener los pagos fallidos");
        }
        return response;
    },
};