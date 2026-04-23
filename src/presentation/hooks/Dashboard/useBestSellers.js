import { useState } from "react";
import { getBestSellersUseCase } from "../../../domain/usecases/dashboard/getBestSellers.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useBestSellers() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const bestSellers = async (count) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getBestSellersUseCase(count, { dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { bestSellers, loading, error };
}
