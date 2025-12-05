import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, DollarSign, ShoppingBag, Users } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { themeService, Theme } from "@/lib/theme";

const Analytics = () => {
  const [themeConfig, setThemeConfig] = useState(() => themeService.getThemeConfig());

  // Listen for theme changes
  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<Theme>) => {
      setThemeConfig(themeService.getThemeConfig());
    };
    window.addEventListener("themechange", handleThemeChange as EventListener);
    return () => {
      window.removeEventListener("themechange", handleThemeChange as EventListener);
    };
  }, []);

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
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Analytics Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/analytics.jpg)',
        }}
      >
        {/* Dark Overlay for better contrast - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-br ${themeConfig.colors.overlay}`} />
        
        {/* Subtle Color Gradient Overlay - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-tr ${themeConfig.colors.overlaySecondary}`} />
      </div>
      
      {/* Animated Color Accents */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Mixed Color Geometric Shapes - Subtle */}
        <div className="absolute top-0 left-0 w-full h-full">
          {/* Purple Circle */}
          <div className="absolute top-20 -left-20 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse" />
          {/* Blue Circle */}
          <div className="absolute bottom-20 -right-20 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          {/* Pink Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          {/* Cyan Circle */}
          <div className="absolute top-10 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }} />
          {/* Indigo Circle */}
          <div className="absolute bottom-10 left-1/4 w-88 h-88 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Multi-color Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 via-cyan-500/5 to-transparent -skew-x-12 animate-shimmer" />
      </div>

      {/* Glass Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20 dark:border-white/10 relative">
        {/* Glass inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 py-4 relative z-10">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">Analytics</h1>
          <p className="text-sm text-white/80 drop-shadow">Sales insights and performance</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="w-full justify-start mb-6 backdrop-blur-sm bg-white/10 border border-white/20">
            <TabsTrigger value="daily" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Daily</TabsTrigger>
            <TabsTrigger value="weekly" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Weekly</TabsTrigger>
            <TabsTrigger value="monthly" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Monthly</TabsTrigger>
          </TabsList>

          {["daily", "weekly", "monthly"].map((period) => (
            <TabsContent key={period} value={period} className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02] transition-all">
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <p className="text-sm text-white/70 drop-shadow">Total Sales</p>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">
                        ${stats[period as keyof typeof stats].sales.toFixed(2)}
                      </p>
                    </div>
                    <DollarSign className="h-10 w-10 text-green-400 drop-shadow" />
                  </div>
                </Card>

                <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02] transition-all">
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <p className="text-sm text-white/70 drop-shadow">Total Orders</p>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">
                        {stats[period as keyof typeof stats].orders}
                      </p>
                    </div>
                    <ShoppingBag className="h-10 w-10 text-blue-400 drop-shadow" />
                  </div>
                </Card>

                <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02] transition-all">
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <p className="text-sm text-white/70 drop-shadow">Avg Order</p>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">
                        ${stats[period as keyof typeof stats].avgOrder.toFixed(2)}
                      </p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-yellow-400 drop-shadow" />
                  </div>
                </Card>
              </div>

              {/* Top Products */}
              <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
                {/* Glass inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold mb-4 text-white drop-shadow-lg">
                    Best-Selling Products
                  </h3>
                  <div className="space-y-3">
                    {topProducts.map((product, index) => (
                      <div key={product.name} className="flex items-center justify-between py-2 border-b border-white/20 last:border-0">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-white/60 drop-shadow">
                            #{index + 1}
                          </span>
                          <div>
                            <p className="font-medium text-white drop-shadow">{product.name}</p>
                            <p className="text-sm text-white/70 drop-shadow">{product.sales} sold</p>
                          </div>
                        </div>
                        <span className="font-bold text-white drop-shadow-lg">
                          ${product.revenue.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Top Tables */}
              <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
                {/* Glass inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-white drop-shadow" />
                    <h3 className="text-lg font-semibold text-white drop-shadow-lg">
                      Most Active Tables
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {topTables.map((table) => (
                      <div key={table.table} className="flex items-center justify-between py-2 border-b border-white/20 last:border-0">
                        <div>
                          <p className="font-medium text-white drop-shadow">
                            Table {table.table}
                          </p>
                          <p className="text-sm text-white/70 drop-shadow">
                            {table.orders} orders
                          </p>
                        </div>
                        <span className="font-bold text-white drop-shadow-lg">
                          ${table.revenue.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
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
