import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

interface ProductCardProps {
  name: string;
  category: string;
  price: number;
  image?: string;
  description?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ProductCard = ({ name, category, price, image, description, onEdit, onDelete }: ProductCardProps) => {
  return (
    <Card className="p-4 hover:shadow-2xl transition-all backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02]">
      {/* Glass inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="flex items-center gap-4 relative z-10">
        {/* Product Image */}
        {image ? (
          <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-white/20 flex-shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-20 h-20 rounded-lg bg-white/10 border border-white/20 flex-shrink-0 flex items-center justify-center">
            <span className="text-white/40 text-xs">No Image</span>
          </div>
        )}

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-white drop-shadow truncate">{name}</h4>
          <p className="text-sm text-white/70 drop-shadow">{category}</p>
          {description && (
            <p className="text-xs text-white/60 drop-shadow mt-1 line-clamp-1">{description}</p>
          )}
        </div>

        {/* Price and Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-lg font-bold text-white drop-shadow-lg">${price.toFixed(2)}</span>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
              onClick={onEdit}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-red-300 hover:text-red-200"
              onClick={onDelete}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
