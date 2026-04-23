

export async function getBestSellersUseCase(count, { dashboardRepository }) {
  if (!dashboardRepository)
    throw new Error("Error interno de la aplicación");
  return await dashboardRepository.getBestSellers(count,);
}