import { useState } from "react";
import { postUpsertCartUseCase } from "../../../domain/usecases/cart/postUpsertCart.usecase";
import { cartRepository } from "../../../infrastructure/repositories/cart/cart.repository";

export function useUpsertCart() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const upsertCart = async (productId, count) => {
    setLoading(true);
    setError(null);

    try {
      const response = await postUpsertCartUseCase(
        { productId, count },
        { cartRepository }
      );

      return response;

    } catch (err) {

      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
      
    } finally {
      setLoading(false);
    }
  };

  return { upsertCart, loading, error };
}
