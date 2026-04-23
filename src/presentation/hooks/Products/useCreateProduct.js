import { useState } from "react";
import { postProductUseCase } from "../../../domain/usecases/product/postProduct.usecase";
import { productRepository } from "../../../infrastructure/repositories/product/product.repository";

export function useCreateProduct() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const create = async (product) => {
        setLoading(true);
        setError(null);

        try {
            const response = await postProductUseCase(product, { productRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            return err;
        } finally {
            setLoading(false)
        }
    };

    return { create, loading, error };
}