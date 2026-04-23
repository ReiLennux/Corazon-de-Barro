import { useState } from "react";
import { getProductImagesUseCase } from "../../../../domain/usecases/product/images/getProductImages.usecase"
import { productImagesRepository } from "../../../../infrastructure/repositories/product/productImages.repository"

export function useGetProductImages() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const productImages = async (productId) => {
        setLoading(true);
        setError(null);

        try {
            const response = await getProductImagesUseCase(productId, { productImagesRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { productImages, loading, error };
}