import { useState } from "react";
import { loginUser } from "../../../domain/usecases/auth/loginUser.usecase";
import { authRepository } from "../../../infrastructure/repositories/auth/auth.repository";

export function useLoginUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (credentials) => {
    setLoading(true);
    setError(null);

    try {
      const response = await loginUser(credentials, { authRepository });
      return response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
