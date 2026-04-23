

export async function postProductUseCase(payload, { productRepository }) {
    if (!productRepository) throw new Error('Error interno de la aplicación');
    return await productRepository.postProduct(payload);
}