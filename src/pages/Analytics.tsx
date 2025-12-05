import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, DollarSign, ShoppingBag, Users } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const Analytics = () => {
  const stats = {
    daily: { sales: 432.50, orders: 18, avgOrder: 24.03 },
    weekly: { sales: 2845.00, orders: 124, avgOrder: 22.94 },
    monthly: { sales: 11280.00, orders: 487, avgOrder: 23.16 },
  };

  const topProducts = [
    { name: "Burger", sales: 145, revenue: 1883.55 },
    { name: "Pizza", sales: 98, revenue: 1567.02 },
    { name: "Pasta", sales: 87, revenue: 1217.13 },
    { name: "Coffee", sales: 156, revenue: 702.00 },
  ];

  const topTables = [
    { table: 3, orders: 45, revenue: 1245.50 },
    { table: 1, orders: 38, revenue: 1087.25 },
    { table: 5, orders: 32, revenue: 945.75 },
  ];

  return (
    <div className="min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-card-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground">Sales insights and performance</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>

          {["daily", "weekly", "monthly"].map((period) => (
            <TabsContent key={period} value={period} className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Sales</p>
                      <p className="text-2xl font-bold text-primary">
                        ${stats[period as keyof typeof stats].sales.toFixed(2)}
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-success" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Orders</p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {stats[period as keyof typeof stats].orders}
                      </p>
                    </div>
                    <ShoppingBag className="h-10 w-10 text-info" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Order</p>
                      <p className="text-2xl font-bold text-card-foreground">
                        ${stats[period as keyof typeof stats].avgOrder.toFixed(2)}
                      </p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-warning" />
                  </div>
                </Card>
              </div>

              {/* Top Products */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-card-foreground">
                  Best-Selling Products
                </h3>
                <div className="space-y-3">
                  {topProducts.map((product, index) => (
                    <div key={product.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-muted-foreground">
                          #{index + 1}
                        </span>
                        <div>
                          <p className="font-medium text-card-foreground">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.sales} sold</p>
                        </div>
                      </div>
                      <span className="font-bold text-primary">
                        ${product.revenue.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Top Tables */}
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-card-foreground">
                    Most Active Tables
                  </h3>
                </div>
                <div className="space-y-3">
                  {topTables.map((table) => (
                    <div key={table.table} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-card-foreground">
                          Table {table.table}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {table.orders} orders
                        </p>
                      </div>
                      <span className="font-bold text-primary">
                        ${table.revenue.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
};

export default Analytics;
