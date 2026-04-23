import { useState } from "react";
import { postProductImageUseCase } from "../../../../domain/usecases/product/images/postProductImage.usecase"
import { productImagesRepository } from "../../../../infrastructure/repositories/product/productImages.repository"

export function useUploadProductImages() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const uploadProductImage = async (productId, image) => {
        setLoading(true);
        setError(null);

        try {
            const response = await postProductImageUseCase(productId, image, { productImagesRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { uploadProductImage, loading, error };
}