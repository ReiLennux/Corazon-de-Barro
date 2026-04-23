import {
  getCartApi,
  patchCartItemApi,
  postRemoveCartItemApi,
  postUpsertCartApi,
} from "../../api/cart/cart.api";

export const cartRepository = {
    
  getCart: async () => {
    const response = await getCartApi();
    if (!response) {
      throw new Error("Error al obtener el carrito");
    }
    return response;
  },

  patchCartItem: async (payload) => {
    const response = await patchCartItemApi(payload);
    if (!response) {
      throw new Error("Error al obtener el carrito");
    }
    return response;
  },

  removeCartItem: async (cartDetailsId) => {
    const response = await postRemoveCartItemApi(cartDetailsId);
    if (!response) {
      throw new Error("Error al obtener el carrito");
    }
    return response;
  },

  upsertCart: async (payload) => {
    const response = await postUpsertCartApi(payload);
    if (!response) {
      throw new Error("Error al obtener el carrito");
    }
    return response;
  },

};
