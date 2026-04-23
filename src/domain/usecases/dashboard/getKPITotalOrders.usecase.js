

export async function getKPITotalOrdersUseCase({ dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getKPITotalOrders();
}