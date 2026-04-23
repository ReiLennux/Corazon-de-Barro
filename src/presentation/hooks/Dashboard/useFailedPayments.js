import { useState } from "react";
import { getFailedPaymentsUseCase } from "../../../domain/usecases/dashboard/getFailedPayments.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useFailedPayments() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const failedPayments = async (count) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getFailedPaymentsUseCase(count, { dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { failedPayments, loading, error };
}
