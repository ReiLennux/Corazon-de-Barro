import { useState } from "react";
import {getCartUseCase} from "../../../domain/usecases/cart/getCart.usecase";
import {cartRepository} from "../../../infrastructure/repositories/cart/cart.repository";

export function useGetCart() {
    const [loading, setLoading] = useState(false);
        const [error, setError] = useState(null);
    
        const cart = async () => {
            setLoading(true);
            setError(null);
    
            try {
                const response = await getCartUseCase({ cartRepository });
                return response;
            } catch (err) {
                const message = err instanceof Error ? err.message : "Unknown error";
                setError(message);
                throw err;
            } finally {
                setLoading(false);
            }
        };
    
        return { cart, loading, error }; 
}