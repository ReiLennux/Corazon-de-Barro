import { Package } from 'lucide-react';
import { Pagination } from 'flowbite-react';
import ProductCard from './ProductCard';

const Catalog = ({ products = [], totalCount = 0, isLoading = false, currentPage = 1, pageSize = 20, onPageChange }) => {
  const totalPages = Math.ceil(totalCount / pageSize);
  const startItem = ((currentPage - 1) * pageSize) + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  if (isLoading) {
    return (
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-neutral-800 animate-pulse"
            >
              <div className="w-full aspect-[4/3] bg-gray-200 dark:bg-neutral-800" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-1/2" />
                <div className="h-5 bg-gray-200 dark:bg-neutral-800 rounded w-3/4" />
                <div className="h-4 bg-gray-200 dark:bg-neutral-800 rounded w-1/3" />
                <div className="h-10 bg-gray-200 dark:bg-neutral-800 rounded mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 min-h-[60vh]">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-100 dark:bg-neutral-800 mb-4">
            <Package className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 dark:text-gray-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No hay productos disponibles
          </h3>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
            No se encontraron productos. Intenta ajustar los filtros o vuelve más tarde.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8">
      <div className="mb-4 sm:mb-6">
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {totalCount}
          </span>{' '}
          {totalCount === 1 ? 'producto encontrado' : 'productos encontrados'}
        </p>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
        {products.map((product) => (
          <div key={product.productId} className="cursor-pointer">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-8 pt-4 border-t border-gray-200 dark:border-neutral-800">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
            Mostrando {startItem} - {endItem} de {totalCount} productos
          </p>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
            showIcons
            className="w-full sm:w-auto justify-center"
          />
        </div>
      )}
    </div>
  );
};

export default Catalog;