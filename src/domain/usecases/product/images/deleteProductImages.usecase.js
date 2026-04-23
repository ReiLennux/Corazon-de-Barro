

export async function deleteProductImagesUseCase(imageId, { productImagesRepository }) {
    if (!productImagesRepository) throw new Error('Error interno de la aplicación');
    return await productImagesRepository.deleteProductImage(imageId)
}