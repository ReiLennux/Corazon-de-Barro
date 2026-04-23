import { useState } from "react";
import { deleteProductUseCase } from "../../../domain/usecases/product/deleteProduct.usecase"
import { productRepository } from "../../../infrastructure/repositories/product/product.repository";

export function useRemoveProduct() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const remove = async (id) => {
        setLoading(true);
        setError(null);

        try {
            const response = await deleteProductUseCase(id, { productRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {remove, loading, error};

}