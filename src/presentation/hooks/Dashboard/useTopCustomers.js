import { useState } from "react";
import { getTopCustomersUseCase } from "../../../domain/usecases/dashboard/getTopCustomers.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useTopCustomers() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const topCustomers = async (count) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getTopCustomersUseCase(count, { dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { topCustomers, loading, error };
}
