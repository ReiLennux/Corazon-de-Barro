

export async function getTopCustomersUseCase(count, { dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getTopCustomers(count);
}