import { useState } from "react";
import { putProductUseCase } from "../../../domain/usecases/product/putProduct.usecase";
import { productRepository } from "../../../infrastructure//repositories/product/product.repository";


export function useUpdateProduct() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const update = async (product) => {
        setLoading(true);
        setError(null);

        try {
            const response = await putProductUseCase(product, {productRepository});
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            return err;
        } finally {
            setLoading(false)
        }
    }

    return { update, loading, error};

}