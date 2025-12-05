import { useState } from "react";
import { Plus, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import TableCard from "@/components/TableCard";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";

type TableStatus = "free" | "occupied" | "paid";

interface Table {
  id: number;
  number: number;
  status: TableStatus;
}

const Index = () => {
  const [tables, setTables] = useState<Table[]>([
    { id: 1, number: 1, status: "free" },
    { id: 2, number: 2, status: "occupied" },
    { id: 3, number: 3, status: "paid" },
    { id: 4, number: 4, status: "free" },
    { id: 5, number: 5, status: "free" },
    { id: 6, number: 6, status: "occupied" },
  ]);

  const handleAddTable = () => {
    const newTable: Table = {
      id: tables.length + 1,
      number: tables.length + 1,
      status: "free",
    };
    setTables([...tables, newTable]);
    toast({
      title: "Table added",
      description: `Table ${newTable.number} has been created`,
    });
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      {/* Top Bar */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-card-foreground">My Restaurant</h1>
            <p className="text-sm text-muted-foreground">Point of Sale</p>
          </div>
          <Button size="icon" variant="ghost">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground">Table Management</h2>
          <p className="text-muted-foreground">Select a table to take orders</p>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tables.map((table) => (
            <TableCard
              key={table.id}
              id={table.id}
              number={table.number}
              status={table.status}
            />
          ))}
        </div>
      </main>

      {/* Floating Add Button */}
      <Button
        onClick={handleAddTable}
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-40"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <BottomNav />
    </div>
  );
};

export default Index;
