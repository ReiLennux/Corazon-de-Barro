

export async function getCartUseCase({cartRepository}) {
  if (!cartRepository) throw new Error('Error interno de la aplicación');
  return await cartRepository.getCart();
}