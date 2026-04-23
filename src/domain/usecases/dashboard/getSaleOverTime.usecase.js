

export async function getSaleOverTimeUseCase(startDate, endDate, { dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getSalesOverTime(startDate, endDate);
}