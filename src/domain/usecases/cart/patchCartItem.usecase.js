
export async function patchCartItemUseCase(payload, { cartRepository }) {
  if (!cartRepository) throw new Error("Error interno de la aplicación");
  return await cartRepository.patchCartItem(payload);
}
