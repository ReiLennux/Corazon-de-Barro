

export async function postSetPrimaryProductImageUseCase(imageId, productId, { productImagesRepository }) {
    if (!productImagesRepository) throw new Error('Error interno de la aplicación');
    return await productImagesRepository.postSetPrimaryImage(imageId, productId);
}