import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface OrderItemProps {
  name: string;
  price: number;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const OrderItem = ({ name, price, quantity, onIncrease, onDecrease }: OrderItemProps) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border">
      <div className="flex-1">
        <p className="font-medium text-card-foreground">{name}</p>
        <p className="text-sm text-muted-foreground">${price.toFixed(2)} each</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={onDecrease}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
        <Button
          size="icon"
          variant="outline"
          className="h-8 w-8"
          onClick={onIncrease}
        >
          <Plus className="h-4 w-4" />
        </Button>
        <span className="font-bold text-primary w-20 text-right">
          ${(price * quantity).toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default OrderItem;
