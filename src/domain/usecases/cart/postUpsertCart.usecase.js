
export async function postUpsertCartUseCase(payload, { cartRepository }) {
  if (!cartRepository) throw new Error('Error interno del servidor');
  return await cartRepository.upsertCart(payload);
}
