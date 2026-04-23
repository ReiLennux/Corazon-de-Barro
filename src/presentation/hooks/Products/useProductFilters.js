import { useState } from "react";
import { getCategoriesUseCase } from "../../../domain/usecases/product/filters/getCategories.usecase";
import { productFiltersRepository } from "../../../infrastructure/repositories/product/productFilters.repository";
import { getRegionsUsecase } from "../../../domain/usecases/product/filters/getRegions.usecase";


export function useCategories() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const categories = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await getCategoriesUseCase({ productFiltersRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return { categories, loading, error };
}

export function useRegions() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const regions = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await getRegionsUsecase({ productFiltersRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { regions, loading, error };
}