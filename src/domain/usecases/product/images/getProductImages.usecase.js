

export async function getProductImagesUseCase(productId, { productImagesRepository }) {
    if (!productImagesRepository) throw new Error('Error interno de la aplicación');
    return await productImagesRepository.getProductImages(productId)
}