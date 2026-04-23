import { useState } from "react";
import { getKPIPendingOrdersUseCase } from "../../../domain/usecases/dashboard/getKPIPendingOrders.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useKPIPendingOrders() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const pendingOrders = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getKPIPendingOrdersUseCase({ dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { pendingOrders, loading, error };
}
