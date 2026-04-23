
export async function registerUser(payload, { authRepository }) {
  if (!authRepository) throw new Error('Error interno del servidor');
  return await authRepository.registerUser(payload);
}
