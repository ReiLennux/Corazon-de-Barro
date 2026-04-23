

export async function deleteProductUseCase(id, { productRepository }) {
    if (!productRepository) throw new Error('Error interno de la aplicación');
    return await productRepository.deleteProduct(id);
}