
export async function removeCartItemUseCase(cartDetailsId, { cartRepository }) {
    if(!cartRepository) throw new Error('Error interno de la aplicación');
    return await cartRepository.removeCartItem(cartDetailsId);
}