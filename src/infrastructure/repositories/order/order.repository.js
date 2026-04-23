import { getOrderState, getOrders, postCreateOrder } from "../../api/order/order.api";

export const orderRepository = {

  getOrderState: async (orderId) => {
    const response = await getOrderState(orderId);
    if (!response) {
      throw new Error("Error al obtener el estado del pedido");
    }
    return response;
  },

  getOrders: async () => {
    const response = await getOrders();
    if (!response) {
      throw new Error("Error al obtener los pedidos");
    }
    return response;
  },

  postCreateOrder: async () => {
    const response = await postCreateOrder();
    if (!response) {
      throw new Error("Error al crear el pedido")
    }
    return response
  },

};