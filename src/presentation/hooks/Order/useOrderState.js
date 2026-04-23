import { useState } from "react";
import { getOrderStateUseCase } from "../../../domain/usecases/order/getOrderState.usecase";
import { orderRepository } from "../../../infrastructure/repositories/order/order.repository";

export function useOrderState() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const orderState = async (id) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getOrderStateUseCase({ orderRepository }, id);
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { orderState, loading, error };
}