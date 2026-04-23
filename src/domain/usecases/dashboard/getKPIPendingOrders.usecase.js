

export async function getKPIPendingOrdersUseCase({ dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getKPIPendingOrders();
}