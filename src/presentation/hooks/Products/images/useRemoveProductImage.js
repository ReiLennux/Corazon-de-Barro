import { useState } from "react";
import { deleteProductImagesUseCase } from "../../../../domain/usecases/product/images/deleteProductImages.usecase"
import { productImagesRepository } from "../../../../infrastructure/repositories/product/productImages.repository"

export function useRemoveProductImage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const removeImage = async (imageId) => {
        setLoading(true);
        setError(null);

        try {
            const response = await deleteProductImagesUseCase(imageId, { productImagesRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { removeImage, loading, error };

}