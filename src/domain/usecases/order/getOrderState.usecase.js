

export async function getOrderStateUseCase({ orderRepository }, id) {
  if (!orderRepository) throw new Error('Error interno de la aplicación');
  return await orderRepository.getOrderState(id);
}