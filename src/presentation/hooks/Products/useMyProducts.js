import { useState } from "react";
import { getMyProductsUseCase } from "../../../domain/usecases/product/getMyProducts.usecase";
import { productRepository } from "../../../infrastructure/repositories/product/product.repository";

export function useMyProducts() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const myProducts = async (CategoryId, RegionId, Search, Page, PageSize) => {
        setLoading(true);
        setError(null);

        try {
            const response = await getMyProductsUseCase({ productRepository }, CategoryId, RegionId, Search, Page, PageSize);
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { myProducts, loading, error };
}