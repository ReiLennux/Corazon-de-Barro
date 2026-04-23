

export async function getProductByIdUseCase({ productRepository }, id) {
  if (!productRepository) throw new Error('Error interno de la aplicación');
  return await productRepository.getProductById(id);
}