import { registerApi, loginApi } from "../../api/auth.api";
import { setAuthCookies } from "../../repositories/auth/cookies";
export const authRepository = {

  registerUser: async (request) => {
    const response = await registerApi(request);
    if (!response?.isSuccess) {
      throw new Error(response?.message || "Error al registrar usuario");
    }
    return response;
  },

  loginUser: async (credentials) => {
    const response = await loginApi(credentials);
    if (!response?.isSuccess) {
      throw new Error(response?.message || "Error al iniciar sesión");
    }else if (response?.isSuccess){
        setAuthCookies(response.result)
    }
    return response;
  }
  
};

