

export async function postCreateOrderUseCase({ orderRepository }) {
    if(!orderRepository) throw new Error('Error interno de la aplicación');
    return await orderRepository.postCreateOrder();
}