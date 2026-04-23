import { Card, Badge, ButtonGroup, Button, Spinner } from "flowbite-react";
import { Minus, Plus, X } from "lucide-react";
import logo from "../../../assets/CorazondeBarro.webp";

export default function CartItem({
  product,
  loading,
  onUpdateQuantity,
  onRemove,
}) {
  const { productDto, count, cartDetailsId } = product;

  if (!productDto) return null;

  return (
    <Card
      className={`transition-all ${loading ? "opacity-70" : "hover:shadow-md"}`}
    >
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center ">
        <img
          src={productDto.imageUrl || logo}
          alt={productDto.name}
          className="w-full sm:w-24 h-24 object-cover rounded-lg flex-shrink-0"
        />

        <div className="flex-grow min-w-0 w-full">
          <div className="flex flex-col sm:flex-row justify-between min-w-0">
            <div className="mb-2 sm:mb-0 min-w-0">
              <Badge color="info" className="w-fit mb-2 truncate">
                {productDto.categoryName}
              </Badge>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                {productDto.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1 truncate">
                Desde {productDto.regionName}
              </p>
            </div>

            <div className="text-left sm:text-right mt-2 sm:mt-0 min-w-0">
              <p className="text-xl font-semibold text-gray-900 dark:text-white truncate">
                $
                {productDto.price.toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                })}
              </p>
              <p className="text-sm text-gray-600 mt-1 truncate">
                Total: $
                {(productDto.price * count).toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                })}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-2">
            <ButtonGroup>
              <Button
                size="xs"
                color="alternative"
                onClick={() => onUpdateQuantity(cartDetailsId, count - 1)}
                disabled={count <= 1 || loading}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Button size="xs" color="alternative" disabled>
                {loading ? <Spinner size="sm" /> : count}
              </Button>
              <Button
                size="xs"
                color="alternative"
                onClick={() => onUpdateQuantity(cartDetailsId, count + 1)}
                disabled={count >= productDto.stock || loading}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </ButtonGroup>

            <Button
              size="sm"
              color="failure"
              onClick={() => onRemove(cartDetailsId)}
              disabled={loading}
              pill
            >
              {loading ? <Spinner size="sm" /> : <X className="w-4 h-4" />}
            </Button>
          </div>

          {count >= productDto.stock && (
            <p className="text-xs text-amber-600 mt-2 truncate">
              Stock máximo alcanzado
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
