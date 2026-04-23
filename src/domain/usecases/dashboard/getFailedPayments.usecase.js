

export async function getFailedPaymentsUseCase(count, { dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getFailedPayments(count);
}