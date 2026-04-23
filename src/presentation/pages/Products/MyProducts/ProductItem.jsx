import { Avatar, Badge, TableCell, TableRow, ToggleSwitch, Spinner } from "flowbite-react";
import { useState } from "react";
import ProductActions from "./ProductActions";

export default function ProductItem({ product, onToggle }) {
  const [isToggling, setIsToggling] = useState(false);
  const [toggleError, setToggleError] = useState(null);
  const [isActive, setIsActive] = useState(product.isActive);

  const calculateFee = (price) => (price * 0.1).toFixed(2);

  const handleProductToggle = async () => {
    setIsToggling(true);
    setToggleError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500)); 
      setIsActive(!isActive);
      onToggle?.(product.productId, !isActive);
    } catch (error) {
      setToggleError("Error al cambiar el estado del producto");
      console.error("Error toggling product:", error);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <TableRow className="bg-white dark:bg-gray-800 hover:bg-gray-50">
      {/* Producto */}
      <TableCell className="font-medium text-gray-900">
        <div className="flex items-center gap-2 sm:gap-3">
          <Avatar
            img={product.imageUrls?.[0] || "/api/placeholder/100/100"}
            size="lg"
            className="rounded flex-shrink-0 w-10 h-10 sm:w-14 sm:h-14"
          />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-sm sm:text-base truncate dark:text-white">
              {product.name}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 line-clamp-2 max-w-[140px] sm:max-w-xs">
              {product.description}
            </p>
          </div>
        </div>
      </TableCell>

      {/* Categoría / Región */}
      <TableCell className="hidden sm:table-cell">
        <div className="space-y-1">
          <Badge color="info" className="inline-block text-[11px] sm:text-xs max-w-[100px] truncate">
            {product.category?.name || "Sin categoría"}
          </Badge>
          <p className="text-xs text-gray-600 truncate max-w-[100px] sm:max-w-none">
            {product.region?.name || "Sin región"}
          </p>
        </div>
      </TableCell>

      {/* Stock */}
      <TableCell className="hidden md:table-cell">
        <Badge
          color={
            product.stock > 10
              ? "success"
              : product.stock > 0
              ? "warning"
              : "failure"
          }
          className="inline-block font-bold text-sm sm:text-base"
        >
          {product.stock}
        </Badge>
      </TableCell>

      {/* Precio */}
      <TableCell>
        <div className="space-y-0.5 sm:space-y-1 text-xs sm:text-sm">
          <p className="font-bold text-sm sm:text-lg text-gray-800 truncate dark:text-white">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-[10px] sm:text-xs text-gray-500">
            Comisión: ${calculateFee(product.price)}
          </p>
          <p className="text-[10px] sm:text-xs font-semibold text-green-600">
            Recibes: ${(product.price - calculateFee(product.price)).toFixed(2)}
          </p>
        </div>
      </TableCell>

      {/* Estado */}
      <TableCell className="hidden md:table-cell">
        <div className="flex flex-col gap-1 sm:gap-1.5">
          <div className="flex items-center gap-1 sm:gap-2">
            <ToggleSwitch
              
              checked={isActive}
              color="warning"
              label={
                <span className="text-xs sm:text-sm">
                  {isActive ? "Visible" : "Oculto"}
                </span>
              }
              onChange={handleProductToggle}
              disabled={/*isToggling*/ true}
            />
            {isToggling && <Spinner size="sm" color="warning" />}
          </div>
          {toggleError && (
            <p className="text-[10px] sm:text-xs text-red-500 break-words max-w-[100px] sm:max-w-none">
              {toggleError}
            </p>
          )}
        </div>
      </TableCell>

      {/* Acciones */}
        <ProductActions product={product} />

    </TableRow>
  );
}
