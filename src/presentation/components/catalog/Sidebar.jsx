import { useState, useEffect, useMemo } from "react";
import { TextInput, Button, Spinner, Badge } from "flowbite-react";
import { Search, X, Filter } from "lucide-react";
import {
  useRegions,
  useCategories,
} from "../../hooks/Products/useProductFilters";

const priceRanges = [
  { id: 1, label: "$0 - $500", min: 0, max: 500 },
  { id: 2, label: "$500 - $1,000", min: 500, max: 1000 },
  { id: 3, label: "$1,000 - $2,000", min: 1000, max: 2000 },
  { id: 4, label: "$2,000+", min: 2000, max: null },
];

function FilterSection({ title, children, collapsible = false }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
          {title}
        </h3>
        {collapsible && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-1"
            aria-label={isOpen ? 'Colapsar' : 'Expandir'}
          >
            {isOpen ? "−" : "+"}
          </button>
        )}
      </div>
      {isOpen && children}
    </div>
  );
}

function CheckboxItem({ id, label, checked, onChange, count }) {
  return (
    <label className="flex items-center justify-between py-2 px-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded cursor-pointer group transition-colors">
      <div className="flex items-center flex-1 min-w-0">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          className="w-4 h-4 text-amber-600 bg-gray-100 border-gray-300 rounded focus:ring-amber-500 dark:focus:ring-amber-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 flex-shrink-0"
        />
        <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white truncate">
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 flex-shrink-0">
          ({count})
        </span>
      )}
    </label>
  );
}

function RadioItem({ id, name, label, checked, onChange }) {
  return (
    <label className="flex items-center py-2 px-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded cursor-pointer group transition-colors">
      <input
        type="radio"
        id={id}
        name={name}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-amber-600 bg-gray-100 border-gray-300 focus:ring-amber-500 dark:focus:ring-amber-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600 flex-shrink-0"
      />
      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">
        {label}
      </span>
    </label>
  );
}

export default function Sidebar({ filters, onFilterChange, onClearFilters }) {
  const [localCategories, setLocalCategories] = useState([]);
  const [localRegions, setLocalRegions] = useState([]);
  const [localPriceRange, setLocalPriceRange] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [categoriesFilter, setCategoriesFilter] = useState([]);
  const [regionsFilter, setRegionsFilter] = useState([]);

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
        const [categoryResponse, regionResponse] = await Promise.all([
          categories(),
          regions(),
        ]);

        if (categoryResponse?.isSuccess) {
          setCategoriesFilter(categoryResponse.result || []);
        }
        if (regionResponse?.isSuccess) {
          setRegionsFilter(regionResponse.result || []);
        }
      } catch (error) {
        console.error("Error fetching filters:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (filters.CategoryId) {
      setLocalCategories([filters.CategoryId]);
    } else if (filters.CategoryIds?.length > 0) {
      setLocalCategories(filters.CategoryIds);
    } else {
      setLocalCategories([]);
    }

    if (filters.RegionId) {
      setLocalRegions([filters.RegionId]);
    } else if (filters.RegionIds?.length > 0) {
      setLocalRegions(filters.RegionIds);
    } else {
      setLocalRegions([]);
    }

    if (filters.MinPrice != null || filters.MaxPrice != null) {
      const matchingRange = priceRanges.find(
        (range) =>
          range.min === filters.MinPrice && range.max === filters.MaxPrice
      );
      setLocalPriceRange(matchingRange || null);
    } else {
      setLocalPriceRange(null);
    }

    if (filters.Search) {
      setSearchTerm(filters.Search);
    } else {
      setSearchTerm("");
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.trim() !== (filters.Search || "")) {
        onFilterChange({ Search: searchTerm.trim() || undefined });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleCategoryToggle = (categoryId) => {
    setLocalCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleRegionToggle = (regionId) => {
    setLocalRegions((prev) =>
      prev.includes(regionId)
        ? prev.filter((id) => id !== regionId)
        : [...prev, regionId]
    );
  };

  const handlePriceChange = (range) => {
    setLocalPriceRange(localPriceRange?.id === range.id ? null : range);
  };

  const handleApplyFilters = () => {
    const newFilters = {};

    if (localCategories.length === 1) {
      newFilters.CategoryId = localCategories[0];
    } else if (localCategories.length > 1) {
      newFilters.CategoryIds = localCategories;
    }

    if (localRegions.length === 1) {
      newFilters.RegionId = localRegions[0];
    } else if (localRegions.length > 1) {
      newFilters.RegionIds = localRegions;
    }

    if (localPriceRange) {
      if (localPriceRange.min != null) newFilters.MinPrice = localPriceRange.min;
      if (localPriceRange.max != null) newFilters.MaxPrice = localPriceRange.max;
    }

    if (searchTerm.trim()) {
      newFilters.Search = searchTerm.trim();
    }
    //nuevo
    if (Object.keys(newFilters).length === 0) {
    onClearFilters();
  } else {
    onFilterChange(newFilters);
  }
    //fin de nuevo
    onFilterChange(newFilters);
  };

  // Limpiar todos los filtros
  const handleClearAll = () => {
    setLocalCategories([]);
    setLocalRegions([]);
    setLocalPriceRange(null);
    setSearchTerm("");
    onClearFilters();
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (localCategories.length > 0) count++;
    if (localRegions.length > 0) count++;
    if (localPriceRange) count++;
    if (searchTerm.trim()) count++;
    return count;
  }, [localCategories, localRegions, localPriceRange, searchTerm]);

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Filtros
            </h2>
          </div>
          {activeFiltersCount > 0 && (
            <Badge color="warning" size="sm">
              {activeFiltersCount}
            </Badge>
          )}
        </div>

        <div className="relative">
          <TextInput
            id="search"
            type="text"
            icon={Search}
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sizing="md"
            className="w-full"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Limpiar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <FilterSection title="Categorías" collapsible>
          <div className="space-y-0.5 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {loadingCategories ? (
              <div className="flex items-center justify-center py-4">
                <Spinner size="sm" color="warning" />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  Cargando...
                </span>
              </div>
            ) : errorCategories ? (
              <div className="text-sm text-red-500 dark:text-red-400 py-2">
                Error al cargar categorías
              </div>
            ) : categoriesFilter.length > 0 ? (
              categoriesFilter.map((cat) => (
                <CheckboxItem
                  key={cat.categoryId}
                  id={`cat-${cat.categoryId}`}
                  label={cat.name}
                  checked={localCategories.includes(cat.categoryId)}
                  onChange={() => handleCategoryToggle(cat.categoryId)}
                />
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-2">
                No hay categorías disponibles
              </p>
            )}
          </div>
        </FilterSection>

        <FilterSection title="Regiones" collapsible>
          <div className="space-y-0.5 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
            {loadingRegions ? (
              <div className="flex items-center justify-center py-4">
                <Spinner size="sm" color="warning" />
                <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                  Cargando...
                </span>
              </div>
            ) : errorRegions ? (
              <div className="text-sm text-red-500 dark:text-red-400 py-2">
                Error al cargar regiones
              </div>
            ) : regionsFilter.length > 0 ? (
              regionsFilter.map((region) => (
                <CheckboxItem
                  key={region.regionId}
                  id={`reg-${region.regionId}`}
                  label={region.name}
                  checked={localRegions.includes(region.regionId)}
                  onChange={() => handleRegionToggle(region.regionId)}
                />
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400 py-2">
                No hay regiones disponibles
              </p>
            )}
          </div>
        </FilterSection>

        <FilterSection title="Rango de Precios" collapsible>
          <div className="space-y-0.5">
            {priceRanges.map((range) => (
              <RadioItem
                key={range.id}
                id={`price-${range.id}`}
                name="price-range"
                label={range.label}
                checked={localPriceRange?.id === range.id}
                onChange={() => handlePriceChange(range)}
              />
            ))}
          </div>
        </FilterSection>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2 bg-white dark:bg-gray-900">
        <Button
          onClick={handleApplyFilters}
          className="w-full bg-amber-600 hover:bg-amber-700 focus:ring-4 focus:ring-amber-300 dark:focus:ring-amber-800"
          size="md"
        >
          <Filter className="w-4 h-4 mr-2" />
          Aplicar Filtros
        </Button>

        {activeFiltersCount > 0 && (
          <Button
            onClick={handleClearAll}
            color="light"
            className="w-full"
            size="md"
          >
            <X className="w-4 h-4 mr-2" />
            Limpiar Filtros
          </Button>
        )}
      </div>
    </div>
  );
}