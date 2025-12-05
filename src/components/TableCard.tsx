import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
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
    <Link to={status === "free" ? `/order/${id}` : "#"}>
      <Card
        className={cn(
          "p-6 hover:shadow-lg transition-all cursor-pointer border-2",
          config.border,
          config.bgLight
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-card-foreground">
              Table {number}
            </h3>
          </div>
          <div
            className={cn(
              "w-3 h-3 rounded-full",
              config.color
            )}
          />
          <span className={cn("text-sm font-semibold", config.textColor)}>
            {config.label}
          </span>
        </div>
      </Card>
    </Link>
  );
};

export default TableCard;
