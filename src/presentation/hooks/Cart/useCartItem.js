import { useState } from "react";
import { patchCartItemUseCase } from "../../../domain/usecases/cart/patchCartItem.usecase";
import { cartRepository } from "../../../infrastructure/repositories/cart/cart.repository";

export function useCartItem() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const patchItem = async (CartDetailsId, count ) => {
        setLoading(true);
        setError(null);

        try {
            const response = await patchCartItemUseCase({CartDetailsId, count}, { cartRepository });
            return response;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unknown error";
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { patchItem, loading, error };
}