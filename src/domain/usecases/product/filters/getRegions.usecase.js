
export async function  getRegionsUsecase({ productFiltersRepository }) {
    if (!productFiltersRepository) throw new Error('Error interno del servidor');
    return await productFiltersRepository.getRegionFilters();
}