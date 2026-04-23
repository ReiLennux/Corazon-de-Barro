import { useState, useEffect, useCallback } from 'react';
import { Filter, X } from 'lucide-react';
import Sidebar from '../../components/catalog/Sidebar';
import Catalog from '../../components/catalog/Catalog';
import { ProductsApi } from '../../../infrastructure/api/product/productCatalog.api';

function buildQueryParams(filters) {
  const params = new URLSearchParams();

  if (filters.CategoryId) {
    params.append('CategoryId', filters.CategoryId);
  } else if (filters.CategoryIds?.length > 0) {
    filters.CategoryIds.forEach((id) => params.append('CategoryIds', id));
  }

  if (filters.RegionId) {
    params.append('RegionId', filters.RegionId);
  } else if (filters.RegionIds?.length > 0) {
    filters.RegionIds.forEach((id) => params.append('RegionIds', id));
  }

  if (filters.MinPrice != null) params.append('MinPrice', filters.MinPrice);
  if (filters.MaxPrice != null) params.append('MaxPrice', filters.MaxPrice);

  if (filters.Search?.trim()) params.append('Search', filters.Search.trim());

  if (filters.OrderDesc != null) params.append('OrderDesc', filters.OrderDesc);

  params.append('Page', filters.Page || 1);
  params.append('PageSize', filters.PageSize || 20);

  return params.toString();
}

export default function CatalogScreen() {
  const [filters, setFilters] = useState({
    Page: 1,
    PageSize: 20,
  });
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();
    
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const queryString = buildQueryParams(filters);
        
        const data = await ProductsApi(queryString);
        
        if (abortController.signal.aborted) return;

        if (data?.isSuccess) {
          setProducts(data.result?.items || []);
          setTotalCount(data.result?.totalCount || 0);
        } else {
          setProducts([]);
          setTotalCount(0);
          setError(data?.message || 'Error al cargar productos');
        }
      } catch (err) {
        if (abortController.signal.aborted) return;
        setProducts([]);
        setTotalCount(0);
        setError('Error al cargar productos. Por favor, intenta nuevamente.');
        console.error(err);
      } finally {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      abortController.abort();
    };
  }, [filters]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters({
      Page: 1,
      PageSize: 20,
      ...newFilters,
    });

    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({
      Page: 1,
      PageSize: 20,
    });
  }, []);

  const handlePageChange = useCallback((newPage) => {
    setFilters(prev => ({
      ...prev,
      Page: newPage,
    }));
    
    // Scroll suave al inicio del catálogo
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isSidebarOpen &&
        window.innerWidth < 1024 &&
        !e.target.closest('.sidebar-content') &&
        !e.target.closest('.sidebar-toggle')
      ) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSidebarOpen]);

  useEffect(() => {
    if (isSidebarOpen && window.innerWidth < 1024) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  return (
    <div className="pt-12 min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="lg:hidden sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-neutral-800 px-4 py-3 shadow-sm">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="sidebar-toggle flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors w-full justify-center sm:w-auto"
        >
          <Filter className="w-4 h-4" />
          Filtros
          {totalCount > 0 && (
            <span className="ml-1 text-sm">({totalCount})</span>
          )}
        </button>
      </div>

      {isSidebarOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity" />
      )}

      <div className="flex relative">
        <aside
          className={`
            sidebar-content
            fixed lg:sticky top-0 left-0 h-screen
            w-80 lg:w-72 xl:w-80
            bg-white dark:bg-neutral-900
            border-r border-gray-200 dark:border-neutral-800
            transform transition-transform duration-300 ease-in-out
            z-50 lg:z-10
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <div className="lg:hidden absolute top-4 right-4 z-10">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors"
              aria-label="Cerrar filtros"
            >
              <X className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </button>
          </div>

          <Sidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        <main className="flex-1 min-w-0">
          {error && (
            <div className="mx-4 mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
            </div>
          )}
          
          <Catalog
            products={products}
            totalCount={totalCount}
            isLoading={isLoading}
            currentPage={filters.Page}
            pageSize={filters.PageSize}
            onPageChange={handlePageChange}
          />
        </main>
      </div>
    </div>
  );
}