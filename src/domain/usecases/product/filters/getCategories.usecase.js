
export async function getCategoriesUseCase({ productFiltersRepository }) {
  if (!productFiltersRepository) throw new Error('Error interno del servidor');
  return await productFiltersRepository.getCategoryFilters();
}