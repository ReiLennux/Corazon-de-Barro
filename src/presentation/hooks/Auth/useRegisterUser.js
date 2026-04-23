import { useState } from "react";
import { registerUser } from "../../../domain/usecases/auth/registerUser.usecase";
import { authRepository } from "../../../infrastructure/repositories/auth/auth.repository";

export function useRegisterUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const register = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await registerUser(userData, { authRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}
