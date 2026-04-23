import { useState } from "react";
import { getMyOrdersUseCase } from "../../../domain/usecases/order/getMyOrders.usecase";
import { orderRepository } from "../../../infrastructure/repositories/order/order.repository";

export function useMyOrders() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const myOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getMyOrdersUseCase({ orderRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { myOrders, loading, error };
}
