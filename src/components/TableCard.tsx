import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type TableStatus = "free" | "occupied" | "paid";

interface TableCardProps {
  id: number;
  number: number;
  status: TableStatus;
}

const statusConfig = {
  free: {
    label: "Free",
    color: "bg-success",
    textColor: "text-success",
    bgLight: "bg-success/10",
    border: "border-success/20",
  },
  occupied: {
    label: "Occupied",
    color: "bg-destructive",
    textColor: "text-destructive",
    bgLight: "bg-destructive/10",
    border: "border-destructive/20",
  },
  paid: {
    label: "Paid",
    color: "bg-info",
    textColor: "text-info",
    bgLight: "bg-info/10",
    border: "border-info/20",
  },
};

const TableCard = ({ id, number, status }: TableCardProps) => {
  const config = statusConfig[status];

  return (
    <Card
      className={cn(
        "p-6 hover:shadow-2xl transition-all cursor-pointer backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative",
        "hover:bg-white/20 hover:scale-105"
      )}
    >
      {/* Glass inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
      
      {/* Border glow based on status */}
      <div className={cn(
        "absolute inset-0 rounded-2xl opacity-30 blur-xl -z-10",
        status === "free" && "bg-green-500/20",
        status === "occupied" && "bg-red-500/20",
        status === "paid" && "bg-blue-500/20"
      )} />
      
      <div className="flex flex-col items-center gap-3 relative z-10">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg">
            Table {number}
          </h3>
        </div>
        <div
          className={cn(
            "w-4 h-4 rounded-full shadow-lg",
            config.color
          )}
        />
        <span className={cn(
          "text-sm font-semibold drop-shadow",
          status === "free" && "text-green-300",
          status === "occupied" && "text-red-300",
          status === "paid" && "text-blue-300"
        )}>
          {config.label}
        </span>
      </div>
    </Card>
  );
};

export default TableCard;
