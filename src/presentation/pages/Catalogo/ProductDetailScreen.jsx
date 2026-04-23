import { useParams } from "react-router-dom";
//import { products } from '../mockups/products';
import ProductImageGallery from "../../components/catalog/ProductImageGallery";
import QuantitySelector from "../../components/catalog/QuantitySelector";
import { useGetProductById } from "../../hooks/Products/useGetProductById";
import { useUpsertCart } from "../../hooks/Cart/useUpsertCart";
import React, { useEffect, useState, useCallback } from "react";
import { ArrowLeft } from "lucide-react";

export default function ProductDetailScreen() {
  const { id } = useParams();
  const { product, loading, error } = useGetProductById();
  const [productData, setProductData] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await product(id); // 👈 llamada al hook
        setProductData(data.result); // la API te devuelve { isSuccess, result, ... }
      } catch (err) {
        console.error(err);
      }
    }

    fetchProduct();
  }, [id]);

  const { upsertCart } = useUpsertCart();
  const handleAddToCart = useCallback(async () => {
    if (!productData || productData.stock === 0 || loading) return;

    try {
      await upsertCart(productData.productId, quantity);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  }, [product.productId, product.stock, loading, upsertCart]);

  if (loading) return <p className="pt-24 p-8">Cargando producto...</p>;
  if (error) return <p className="pt-24 p-8 text-red-600">Error: {error}</p>;
  if (!productData) return <p className="pt-24 p-8">Producto no encontrado</p>;

  if (!product) return <p>Producto no encontrado</p>;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 pb-8 px-4 sm:px-6 lg:px-8 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => (window.location.href = "/home")}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-900 transition-colors dark:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Volver</span>
          </button>
          <div className="h-6 w-px bg-gray-300"></div>
        </div>
        <div className=" p-8 grid grid-cols-1 md:grid-cols-2 gap-8 min-h-screen dark:bg-gray-900">
          <div>
            <ProductImageGallery images={productData.imageUrls} />
          </div>

          {/* Información */}
          <div>
            <p className="mt-4 text-xs text-gray-700">
              {productData.category.name}
            </p>
            <h1 className="text-2xl font-serif text-amber-700">
              {productData.name}
            </h1>
            <p className="text-violet-700 font-semibold text-xl mt-2">
              ${productData.price.toLocaleString()} MXN
            </p>
            <br />
            <description className="dark:text-white">
              {productData.description}
            </description>
            <br />
            <div className="mt-4 bg-gray-50 p-4 rounded dark:bg-gray-900">
              <h2 className="font-semibold mb-2 dark:text-white">
                Caracteristicas
              </h2>
              <ul className="mt-2 text-sm text-gray-600 space-y-1">
                <li>
                  <strong>Región:</strong> {productData.region.name}
                </li>
                <li>
                  <strong>Stock:</strong> {productData.stock} disponibles
                </li>
              </ul>
            </div>
            <div>
              <h3 className="dark:text-white">Cantidad:</h3>
              <QuantitySelector
                value={quantity}
                setValue={setQuantity}
                max={productData.stock}
              />
            </div>
            <button
              onClick={handleAddToCart}
              aria-label={`Agregar ${productData.name} al carrito`}
              className="mt-6 bg-violet-600 text-white px-4 py-2 rounded hover:bg-violet-500 disabled:opacity-50"
              disabled={productData.stock === 0}
            >
              {productData.stock === 0 ? "Sin stock" : "Agregar al carrito"}
            </button>

            {justAdded && (
              <p className="mt-3 text-green-600 font-medium transition-opacity duration-500">
                Producto agregado al carrito
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
