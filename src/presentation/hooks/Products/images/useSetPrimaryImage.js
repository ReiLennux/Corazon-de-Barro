import { useState } from "react";
import { postSetPrimaryProductImageUseCase } from "../../../../domain/usecases/product/images/postSetPrimaryProductImage.usecase"
import { productImagesRepository } from "../../../../infrastructure/repositories/product/productImages.repository"

export function useSetPrimaryImage() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const setPrimaryImage = async (imageId, productId) => {
        setLoading(true);
        setError(null);

        try {
            const response = await postSetPrimaryProductImageUseCase(imageId, productId, { productImagesRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { setPrimaryImage, loading, error };
}