import { useState } from "react";
import { getSaleOverTimeUseCase } from "../../../domain/usecases/dashboard/getSaleOverTime.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useSalesOverTime() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const salesOverTime = async (startDate, endDate) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getSaleOverTimeUseCase(startDate, endDate, { dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { salesOverTime, loading, error };
}
