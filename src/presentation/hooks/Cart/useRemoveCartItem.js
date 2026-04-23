import { useState } from "react";
import { removeCartItemUseCase } from "../../../domain/usecases/cart/removeCartItem.usecase";
import { cartRepository } from "../../../infrastructure/repositories/cart/cart.repository";

export function useRemoveCartItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const removeItem = async (cartDetailsId) => {
    setLoading(true);
    setError(null);

    try {
      const response = await removeCartItemUseCase(cartDetailsId, {cartRepository})
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { removeItem, loading, error };
}
