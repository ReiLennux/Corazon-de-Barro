import { useState } from "react";
import { getKPITotalOrdersUseCase } from "../../../domain/usecases/dashboard/getKPITotalOrders.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useKPITotalOrders() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const totalOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getKPITotalOrdersUseCase({ dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { totalOrders, loading, error };
}
