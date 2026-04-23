import { useState } from "react";
import { getKPITotalSalesUseCase } from "../../../domain/usecases/dashboard/getKPITotalSales.usecase";
import { dashboardRepository } from "../../../infrastructure/repositories/dashboard/dashboard.repository";


export function useKPITotalSales() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const totalSales = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getKPITotalSalesUseCase({ dashboardRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { totalSales, loading, error };
}
