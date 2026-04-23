import { useState } from "react";
import { getRecentOrdersUseCase } from "../../../domain/usecases/dashboard/getRecentOrders.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useRecentOrders() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const recentOrders = async (count) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getRecentOrdersUseCase(count, { dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { recentOrders, loading, error };
}
