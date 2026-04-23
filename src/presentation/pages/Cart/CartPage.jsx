import { useState, useEffect } from "react";
import { Button, Alert } from "flowbite-react";
import { ShoppingCart } from "lucide-react";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import { useGetCart } from "../../hooks/Cart/useGetCart";
import { useCartItem } from "../../hooks/Cart/useCartItem";
import { useRemoveCartItem } from "../../hooks/Cart/useRemoveCartItem";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [shoppingCart, setShoppingCart] = useState(null);
  const [loadingItemId, setLoadingItemId] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const { cart: fetchCart, loading: loadingCart, error: errorCart } = useGetCart();
  const { patchItem, error: errorPatch } = useCartItem();
  const { removeItem: deleteItem, loading: loadingRemove, error: errorRemove } = useRemoveCartItem();

  const navigate = useNavigate();

  const loadCart = async () => {
    try {
      const response = await fetchCart();
      if (response?.isSuccess) {
        setShoppingCart(response.result || {});
      } else {
        throw new Error("No se pudo obtener el carrito");
      }
    } catch (err) {
      console.error("Error al cargar el carrito", err);
      setErrorMessage("Hubo un problema al cargar tu carrito. Inténtalo de nuevo.");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleUpdateQuantity = async (cartDetailsId, newQuantity) => {
    if (newQuantity < 1) return;

    setLoadingItemId(cartDetailsId);
    setErrorMessage(null);

    const prevCart = structuredClone(shoppingCart);
    setShoppingCart((prev) => ({
      ...prev,
      cartDetailsDtos: prev.cartDetailsDtos.map((item) =>
        item.cartDetailsId === cartDetailsId
          ? { ...item, count: newQuantity }
          : item
      ),
    }));

    try {
      const response = await patchItem(cartDetailsId, newQuantity);
      if (!response?.isSuccess) throw new Error();
    } catch (err) {
      console.error(err);
      setErrorMessage("No se pudo actualizar el producto. Intenta nuevamente.");
      setShoppingCart(prevCart);
    } finally {
      setLoadingItemId(null);
    }
  };

  const handleRemoveItem = async (cartDetailsId) => {
    setLoadingItemId(cartDetailsId);
    setErrorMessage(null);

    const prevCart = structuredClone(shoppingCart);
    setShoppingCart((prev) => ({
      ...prev,
      cartDetailsDtos: prev.cartDetailsDtos.filter(
        (i) => i.cartDetailsId !== cartDetailsId
      ),
    }));

    try {
      const response = await deleteItem(cartDetailsId);
      if (!response?.isSuccess) throw new Error();
    } catch (err) {
      console.error(err);
      setErrorMessage("No se pudo eliminar el producto. Intenta nuevamente.");
      setShoppingCart(prevCart);
    } finally {
      setLoadingItemId(null);
    }
  };

const subtotal =
  shoppingCart?.cartDetailsDtos?.reduce((sum, item) => {
    const price = item?.productDto?.price ?? 0;
    const count = item?.count ?? 0;
    return sum + price * count;
  }, 0) ?? 0;

  const shipping = 0;
  const iva = subtotal * 0.16;
  const total = subtotal + shipping; //+ iva;

  const countProducts =
    shoppingCart?.cartDetailsDtos?.reduce((sum, item) => sum + item.count, 0) ||
    0;

  const combinedError = errorMessage || errorCart || errorPatch || errorRemove;

  if (loadingCart || !shoppingCart) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-600">Cargando carrito...</p>
      </div>
    );
  }

  if (shoppingCart.cartDetailsDtos?.length === 0 || shoppingCart.cartDetailsDtos === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4 dark:bg-gray-900">
        <ShoppingCart className="w-24 h-24 text-gray-400 mb-6" />
        <h1 className="text-2xl font-serif text-gray-900 mb-3">
          Tu carrito está vacío
        </h1>
        <p className="text-gray-500 mb-6">
          Aún no has agregado productos. Explora nuestra tienda y encuentra algo
          que te encante.
        </p>
        <Button color="info" onClick={() => navigate("/home")}>
          ← Volver a la tienda
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-34 pb-8 px-3 sm:px-6 lg:px-8 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="mb-6">
            <h1 className="text-3xl font-serif text-gray-900 dark:text-white">Carrito de compras</h1>
            <p className="text-gray-600 mt-1">
              {countProducts} {countProducts === 1 ? "producto" : "productos"}
            </p>
          </div>

          {combinedError && (
            <Alert color="failure" onDismiss={() => setErrorMessage(null)}>
              {combinedError}
            </Alert>
          )}

          <div className="space-y-4">
            {shoppingCart.cartDetailsDtos.map((item) => (
              <CartItem
                key={item.cartDetailsId}
                product={item}
                loading={loadingItemId === item.cartDetailsId || loadingRemove}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveItem}
              />
            ))}
          </div>

          <Button color="info" className="mt-4 dark:text-white" onClick={() => navigate("/home")}>
            ← Continuar comprando
          </Button>
        </div>

        <div className="lg:col-span-1">
          <CartSummary subtotal={subtotal} shipping={shipping} iva={iva} total={total} />
        </div>
      </div>
    </div>
  );
}
