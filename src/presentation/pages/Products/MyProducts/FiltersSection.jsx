import { useEffect, useState } from "react";
import {
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  TextInput,
  Card,
  Badge,
  Alert,
  Spinner,
} from "flowbite-react";
import { ListFilter, Search, X } from "lucide-react";
import {
  useCategories,
  useRegions,
} from "../../../hooks/Products/useProductFilters";

export default function FiltersSection({
  searchTerm,
  setSearchTerm,
  filterCategory,
  setFilterCategory,
  filterRegion,
  setFilterRegion,
}) {
  const [categoriesFilter, setCategoriesFilter] = useState([]);
  const [regionsFilter, setRegionsFilter] = useState([]);
  const [categorySearch, setCategorySearch] = useState("");
  const [regionSearch, setRegionSearch] = useState("");
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const {
    categories,
    loading: loadingCategories,
    error: errorCategories,
  } = useCategories();

  const {
    regions,
    loading: loadingRegions,
    error: errorRegions,
  } = useRegions();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoryResponse = await categories();
        if (categoryResponse.isSuccess) {
          setCategoriesFilter(categoryResponse.result || []);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }

      try {
        const regionResponse = await regions();
        if (regionResponse.isSuccess) {
          setRegionsFilter(regionResponse.result || []);
        }
      } catch (error) {
        console.error("Error fetching regions:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(localSearch);
    }, 900);

    return () => {
      clearTimeout(handler);
    };
  }, [localSearch, setSearchTerm]);

  const getCategoryLabel = () => {
    if (filterCategory === "all") return null;
    const category = categoriesFilter.find(
      (c) => c.categoryId === filterCategory
    );
    return category ? category.name : null;
  };

  const getRegionLabel = () => {
    if (filterRegion === "all") return null;
    const region = regionsFilter.find((r) => r.regionId === filterRegion);
    return region ? region.name : null;
  };

  const filteredCategories = categoriesFilter.filter((cat) =>
    cat.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  const filteredRegions = regionsFilter.filter((reg) =>
    reg.name.toLowerCase().includes(regionSearch.toLowerCase())
  );

  const hasActiveFilters =
    filterCategory !== "all" || filterRegion !== "all" || searchTerm;

  const clearAllFilters = () => {
    setFilterCategory("all");
    setFilterRegion("all");
    setSearchTerm("");
    setLocalSearch("");
  };

  const clearSearch = () => {
    setLocalSearch("");
    setSearchTerm("");
  };

  return (
    <Card>
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
          <div className="flex-1 w-full">
            <TextInput
              type="text"
              icon={Search}
              placeholder="Buscar por nombre, categoría o región..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">

            <Dropdown
              label={
                <div className="flex items-center gap-2 max-w-[150px] sm:max-w-none">
                  <span className="truncate">
                    {getCategoryLabel() || "Categoría"}
                  </span>
                </div>
              }
              color={filterCategory !== "all" ? "info" : "light"}
              size="sm"
              className="flex-shrink-0"
            >
              <DropdownHeader>
                <span className="block text-sm font-semibold mb-2">
                  Filtrar por categoría
                </span>
                <TextInput
                  type="text"
                  placeholder="Buscar categoría..."
                  size="sm"
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </DropdownHeader>

              <div className="max-h-64 overflow-y-auto">
                <DropdownItem
                  onClick={() => {
                    setFilterCategory("all");
                    setCategorySearch("");
                  }}
                >
                  {filterCategory === "all" && "✓ "}Todas las categorías
                </DropdownItem>
                <DropdownDivider />

                {loadingCategories && (
                  <DropdownItem disabled>
                    <Spinner size="sm" className="mr-2" color="warning" />
                    Cargando...
                  </DropdownItem>
                )}

                {errorCategories && (
                  <DropdownItem disabled className="text-red-500 text-sm">
                    Error al cargar
                  </DropdownItem>
                )}

                {!loadingCategories &&
                  !errorCategories &&
                  filteredCategories.length === 0 && (
                    <DropdownItem disabled className="text-gray-500 text-sm">
                      No se encontraron categorías
                    </DropdownItem>
                  )}

                {!loadingCategories &&
                  !errorCategories &&
                  filteredCategories.map((cat) => (
                    <DropdownItem
                      key={cat.categoryId}
                      onClick={() => {
                        setFilterCategory(cat.categoryId);
                        setCategorySearch("");
                      }}
                    >
                      {filterCategory === cat.categoryId && "✓ "}
                      {cat.name}
                    </DropdownItem>
                  ))}
              </div>
            </Dropdown>

            <Dropdown
              label={
                <div className="flex items-center gap-2 max-w-[150px] sm:max-w-none">
                  <span className="truncate">
                    {getRegionLabel() || "Región"}
                  </span>
                </div>
              }
              color={filterRegion !== "all" ? "purple" : "light"}
              size="sm"
              className="flex-shrink-0"
            >
              <DropdownHeader>
                <span className="block text-sm font-semibold mb-2">
                  Filtrar por región
                </span>
                <TextInput
                  type="text"
                  placeholder="Buscar región..."
                  size="sm"
                  value={regionSearch}
                  onChange={(e) => setRegionSearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </DropdownHeader>

              <div className="max-h-64 overflow-y-auto">
                <DropdownItem
                  onClick={() => {
                    setFilterRegion("all");
                    setRegionSearch("");
                  }}
                >
                  {filterRegion === "all" && "✓ "}Todas las regiones
                </DropdownItem>
                <DropdownDivider />

                {loadingRegions && (
                  <DropdownItem disabled>
                    <Spinner size="sm" className="mr-2" color="warning" />
                    Cargando...
                  </DropdownItem>
                )}

                {errorRegions && (
                  <DropdownItem disabled className="text-red-500 text-sm">
                    Error al cargar
                  </DropdownItem>
                )}

                {!loadingRegions &&
                  !errorRegions &&
                  filteredRegions.length === 0 && (
                    <DropdownItem disabled className="text-gray-500 text-sm">
                      No se encontraron regiones
                    </DropdownItem>
                  )}

                {!loadingRegions &&
                  !errorRegions &&
                  filteredRegions.map((reg) => (
                    <DropdownItem
                      key={reg.regionId}
                      onClick={() => {
                        setFilterRegion(reg.regionId);
                        setRegionSearch("");
                      }}
                    >
                      {filterRegion === reg.regionId && "✓ "}
                      {reg.name}
                    </DropdownItem>
                  ))}
              </div>
            </Dropdown>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-start sm:items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <span className="text-xs sm:text-sm text-gray-600 font-medium whitespace-nowrap">
              Filtros activos:
            </span>

            {searchTerm && (
              <Badge
                color="warning"
                className="flex items-center gap-1 px-2 sm:px-3 py-1"
              >
                <Search className="h-3 w-3 flex-shrink-0" />
                <span className="text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                  "{searchTerm}"
                </span>
                <button
                  onClick={clearSearch}
                  className="ml-1 hover:text-red-500 transition-colors flex-shrink-0"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {getCategoryLabel() && (
              <Badge
                color="info"
                className="flex items-center gap-1 px-2 sm:px-3 py-1"
              >
                <span className="text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                  {getCategoryLabel()}
                </span>
                <button
                  onClick={() => setFilterCategory("all")}
                  className="ml-1 hover:text-red-500 transition-colors flex-shrink-0"
                  aria-label="Limpiar categoría"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {getRegionLabel() && (
              <Badge
                color="purple"
                className="flex items-center gap-1 px-2 sm:px-3 py-1"
              >
                <span className="text-xs sm:text-sm truncate max-w-[120px] sm:max-w-none">
                  {getRegionLabel()}
                </span>
                <button
                  onClick={() => setFilterRegion("all")}
                  className="ml-1 hover:text-red-500 transition-colors flex-shrink-0"
                  aria-label="Limpiar región"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            <button
              onClick={clearAllFilters}
              className="text-xs text-red-600 hover:text-red-800 font-medium underline sm:ml-auto transition-colors whitespace-nowrap"
            >
              Limpiar todos
            </button>
          </div>
        )}

        {(errorCategories || errorRegions) && (
          <Alert color="warning">
            <p className="text-xs sm:text-sm break-words">
              {errorCategories && `Error al cargar categorías. `}
              {errorRegions && `Error al cargar regiones.`}
            </p>
          </Alert>
        )}
      </div>
    </Card>
  );
}
