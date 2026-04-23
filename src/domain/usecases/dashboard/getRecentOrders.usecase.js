

export async function getRecentOrdersUseCase(count, { dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getRecentOrders(count);
}