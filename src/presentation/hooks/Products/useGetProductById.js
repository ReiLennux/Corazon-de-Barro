import { useState } from "react";
import { getProductByIdUseCase } from "../../../domain/usecases/product/getProductById.usecase";
import { productRepository } from "../../../infrastructure/repositories/product/product.repository";

export function useGetProductById() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const product = async (id) => {
        setLoading(true);
        setError(null);

        try {
            const response = await getProductByIdUseCase({ productRepository }, id);
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { product, loading, error };
}