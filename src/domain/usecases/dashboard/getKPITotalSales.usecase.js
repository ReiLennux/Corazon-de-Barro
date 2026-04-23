

export async function getKPITotalSalesUseCase({ dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getKPITotalSales();
}