import { useState, useEffect } from "react";
import {
  Button,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
  Pagination,
  Alert,
  Spinner,
} from "flowbite-react";
import { Package, AlertCircle } from "lucide-react";
import ProductItem from "./ProductItem";
import FiltersSection from "./FiltersSection";
import { useMyProducts } from "../../../hooks/Products/useMyProducts";

export default function UserProductsPage() {
  const { myProducts, loading, error } = useMyProducts();

  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterRegion, setFilterRegion] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const categoryId = filterCategory === "all" ? null : filterCategory;
        const regionId = filterRegion === "all" ? null : filterRegion;
        const search = searchTerm.trim() || null;

        const response = await myProducts(
          categoryId,
          regionId,
          search,
          currentPage,
          itemsPerPage
        );
        
        if (response.isSuccess) {
          setProducts(response.result.items || []);
          setTotalItems(response.result.totalCount || 0);
        }
      } catch (err) {
        console.error("Error loading products:", err);
      }
    };

    loadProducts();
  }, [filterCategory, filterRegion, searchTerm, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterCategory, filterRegion]);

  const handleProductToggle = (productId, newState) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.productId === productId ? { ...p, isActive: newState } : p
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 pb-8 px-3 sm:px-6 lg:px-8 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-serif  sm:text-3xl text-amber-900 text-center sm:text-left">
              Mis Publicaciones
            </h1>
            <p className="text-gray-500 mt-1 text-sm sm:text-base text-center sm:text-left">
              {loading ? (
                <span className="flex justify-center sm:justify-start items-center gap-2">
                  <Spinner color="warning" size="sm" />
                  Cargando productos...
                </span>
              ) : (
                <>
                  {totalItems} producto{totalItems !== 1 ? "s" : ""} encontrado{totalItems !== 1 ? "s" : ""}
                  {searchTerm || filterCategory !== "all" || filterRegion !== "all"
                    ? " (con filtros aplicados)"
                    : ""}
                </>
              )}
            </p>
          </div>
          <div className="flex justify-center sm:justify-end dark:text-white">
            <Button
              color="warning"
              href="/add-product"
              className="w-full sm:w-auto text-sm sm:text-base"
            >
              <Package className="mr-2 h-5 w-5 dark:text-white" />
              Agregar Producto
            </Button>
          </div>
        </div>

        {/* Filtros */}
        <FiltersSection
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterRegion={filterRegion}
          setFilterRegion={setFilterRegion}
        />

        {/* Error */}
        {error && (
          <Alert color="failure" icon={AlertCircle}>
            <span className="font-medium">Error:</span> {error}
          </Alert>
        )}

        {/* Tabla */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <Table hoverable>
              <TableHead>
                <TableRow>
                  <TableHeadCell className="min-w-[180px] sm:min-w-[250px]">
                    Producto
                  </TableHeadCell>
                  <TableHeadCell className="hidden sm:table-cell min-w-[150px]">
                    Categoría/Región
                  </TableHeadCell>
                  <TableHeadCell className="hidden md:table-cell">
                    Stock
                  </TableHeadCell>
                  <TableHeadCell className="min-w-[100px] sm:min-w-[120px]">
                    Precio
                  </TableHeadCell>
                  <TableHeadCell className="hidden md:table-cell">
                    Estado
                  </TableHeadCell>
                  <TableHeadCell className="min-w-[120px] sm:min-w-[160px]">
                    Acciones
                  </TableHeadCell>
                </TableRow>
              </TableHead>
              <TableBody className="divide-y divide-gray-200">
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <Spinner size="xl" color="warning" />
                        <p className="text-gray-500">Cargando productos...</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : error ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3">
                        <AlertCircle className="h-12 w-12 text-red-500" />
                        <p className="text-red-500 font-medium">
                          Error al cargar productos
                        </p>
                        <p className="text-sm text-gray-500">{error}</p>
                        <Button
                          color="light"
                          onClick={() => window.location.reload()}
                        >
                          Reintentar
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : products.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-12">
                      <div className="flex flex-col items-center gap-3 px-4">
                        <Package className="h-12 w-12 text-gray-400" />
                        <p className="text-gray-500 font-medium text-center">
                          {searchTerm || filterCategory !== "all" || filterRegion !== "all"
                            ? "No se encontraron productos con los filtros aplicados"
                            : "No tienes productos publicados"}
                        </p>
                        {!searchTerm && filterCategory === "all" && filterRegion === "all" && (
                          <Button color="warning" href="/add-product">
                            <Package className="mr-2 h-5 w-5" />
                            Publicar primer producto
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  products.map((product) => (
                    <ProductItem
                      key={product.productId}
                      product={product}
                      onToggle={handleProductToggle}
                    />
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {!loading && products.length > 0 && totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-4 border-t">
              <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left dark:text-gray-400">
                Mostrando  {Math.min(currentPage * itemsPerPage, totalItems)} de {totalItems} productos
              </p>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => setCurrentPage(page)}
                showIcons
                className="w-full sm:w-auto justify-center"
              />
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}