
export async function loginUser(payload, { authRepository }) {
  if (!authRepository) throw new Error('Error interno del servidor');
  return await authRepository.loginUser(payload);
}
