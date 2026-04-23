import { ButtonGroup, Button } from "flowbite-react";
import { Minus, Plus } from "lucide-react";
export default function QuantitySelector({ value, setValue, max }) {
  const handleIncrease = () => {
    if (value < max) setValue((prev) => prev + 1);
  };
  const handleDecrease = () => {
    if (value > 1) setValue((prev) => prev - 1);
  };

  return (
    <ButtonGroup>
      <Button
        size="xs"
        color="alternative"
        onClick={handleDecrease}
      >
        <Minus className="w-4 h-4" />
      </Button>
      <Button size="xs" color="alternative" disabled>
        {value}
      </Button>
      <Button
        size="xs"
        color="alternative"
        onClick={handleIncrease}
      >
        <Plus className="w-4 h-4" />
      </Button>
    </ButtonGroup>
  );
}
