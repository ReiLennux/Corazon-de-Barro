
export async function getMyProductsUseCase({ productRepository }, CategoryId, RegionId, Search, Page, PageSize) {
  if (!productRepository) throw new Error('Error interno de la aplicación');
  return await productRepository.getMyProducts(CategoryId, RegionId, Search, Page, PageSize);
}