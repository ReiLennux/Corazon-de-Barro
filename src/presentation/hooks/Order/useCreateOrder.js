import { useState } from "react";
import { postCreateOrderUseCase } from "../../../domain/usecases/order/postCreateOrder.usecase";
import { orderRepository } from "../../../infrastructure/repositories/order/order.repository";

export function useCreateOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const create = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await postCreateOrderUseCase({ orderRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      return err;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error };
}
