

export async function postProductImageUseCase(productId, image, { productImagesRepository }) {
    if (!productImagesRepository) throw new Error('Error interno de la aplicación');
    return await productImagesRepository.postProductImage(productId, image)
}