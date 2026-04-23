

export async function getMyOrdersUseCase({ orderRepository }) {
  if (!orderRepository) throw new Error('Error interno de la aplicación');
  return await orderRepository.getOrders();
}