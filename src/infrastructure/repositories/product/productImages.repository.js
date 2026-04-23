import { getProductImagesApi, postProductImageApi, postSetPrimaryImageApi, deleteProductImageApi } from '../../api/product/productImages.api'


export const productImagesRepository = {

    postProductImage: async (productId, image) => {
        const response = await postProductImageApi(productId, image);
        if (!response) {
            throw new Error('Error al subir la imagen del producto');
        }
        return response
    },

    postSetPrimaryImage: async (productId, imageId) => {
        const response = await postSetPrimaryImageApi(imageId, productId);
        if (!response) {
            throw new Error('Error al cambiar la imagen predeterminada');
        }
        return response;
    },

    getProductImages: async (id) => {
        const response = await getProductImagesApi(id);
        if (!response) {
            throw new Error('Error al obtener las imágenes');
        }
        return response
    },

    deleteProductImage: async (imageId) => {
        const response = await deleteProductImageApi(imageId);
        if (!response) {
            throw new Error('Error al eliminar la imagen del producto');
        }
        return response
    }

};