

export async function putProductUseCase(payload, { productRepository }) {
    if (!productRepository) throw new Error('Error interno de la aplicación')
    return await productRepository.putProduct(payload)
}