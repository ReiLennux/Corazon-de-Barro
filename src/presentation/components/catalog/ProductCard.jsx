import { useState, useCallback } from 'react';
import { useUpsertCart } from '../../hooks/Cart/useUpsertCart';
import { ShoppingCart, Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {

    const navigate = useNavigate();
    const handleProductClick = (productId) => {
      navigate(`/producto/${productId}`);
    };
  const { upsertCart, loading, error } = useUpsertCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = useCallback(async () => {
    if (product.stock === 0 || loading) return;

    try {
      await upsertCart(product.productId, 1);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  }, [product.productId, product.stock, loading, upsertCart]);

  const isDisabled = product.stock === 0 || loading;

  return (
    <article
      className={`group flex flex-col bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-sm overflow-hidden transition-all duration-200 border border-gray-100 dark:border-neutral-800 hover:shadow-xl hover:-translate-y-1 ${
        product.stock === 0
          ? 'opacity-60'
          : ''
      }`}
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
      
      <div  onClick={() => handleProductClick(product.productId)}>
         <img
          src={product.imageUrls?.[0] ?? '/placeholder.jpg'}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => {
            e.target.src = '/placeholder.jpg';
          }}
        />
      </div>
       
        
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white text-sm sm:text-base font-semibold px-4 py-2 bg-red-600 rounded-lg">
              Sin stock
            </span>
          </div>
        )}

        {justAdded && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-green-500 text-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium flex items-center gap-1 shadow-lg animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
            Agregado
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate mb-1">
          {product.category?.name || 'Sin categoría'}
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] mb-2">
          {product.name}
        </h3>

        {/* Precio */}
        <div className="flex items-baseline gap-2 mb-3 sm:mb-4">
          <p className="text-lg sm:text-xl font-bold text-gray-900 dark:text-gray-100">
            ${product.price.toFixed(2)}
          </p>
          {product.stock > 0 && product.stock <= 5 && (
            <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">
              ¡Últimas {product.stock} unidades!
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={handleAddToCart}
          aria-label={`Agregar ${product.name} al carrito`}
          className={`mt-auto w-full flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 sm:py-3 text-sm sm:text-base font-medium transition-all duration-200 ${
            product.stock === 0
              ? 'bg-gray-300 dark:bg-neutral-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              : justAdded
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white shadow-sm hover:shadow-md'
          } ${loading ? 'opacity-80 cursor-wait' : ''}`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Agregando...</span>
              <span className="xs:hidden">...</span>
            </>
          ) : justAdded ? (
            <>
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">¡Agregado!</span>
              <span className="xs:hidden">✓</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden xs:inline">Agregar al carrito</span>
              <span className="xs:hidden">Agregar</span>
            </>
          )}
        </button>

        {error && (
          <p className="text-red-500 dark:text-red-400 text-xs sm:text-sm mt-2 text-center animate-in fade-in">
            Error al agregar al carrito
          </p>
        )}
      </div>
    </article>
  );
};

export default ProductCard;