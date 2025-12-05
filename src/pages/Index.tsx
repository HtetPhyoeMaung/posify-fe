import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Settings, Store, LogOut, User, Building2, Phone, Calendar, Palette, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import TableCard from "@/components/TableCard";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";
import { sessionService } from "@/lib/session";
import { orderService, Table } from "@/lib/orders";
import { themeService, Theme, themes } from "@/lib/theme";

const Index = () => {
  const navigate = useNavigate();
  const defaultTables: Table[] = [
    { id: 1, number: 1, status: "free" },
    { id: 2, number: 2, status: "free" },
    { id: 3, number: 3, status: "free" },
    { id: 4, number: 4, status: "free" },
    { id: 5, number: 5, status: "free" },
    { id: 6, number: 6, status: "free" },
  ];

  // Initialize tables from storage or use defaults
  const [tables, setTables] = useState<Table[]>(() => {
    orderService.initializeTables(defaultTables);
    const savedTables = orderService.getTables();
    return savedTables.length > 0 ? savedTables : defaultTables;
  });

  const session = sessionService.getSession();
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => themeService.getTheme());
  const [themeConfig, setThemeConfig] = useState(() => themeService.getThemeConfig());

  // Sync tables with storage when they change
  useEffect(() => {
    orderService.saveTables(tables);
  }, [tables]);

  // Listen for theme changes
  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<Theme>) => {
      setCurrentTheme(e.detail);
      setThemeConfig(themeService.getThemeConfig());
    };
    window.addEventListener("themechange", handleThemeChange as EventListener);
    return () => {
      window.removeEventListener("themechange", handleThemeChange as EventListener);
    };
  }, []);

  const handleThemeChange = (theme: Theme) => {
    themeService.setTheme(theme);
    setCurrentTheme(theme);
    setThemeConfig(themeService.getThemeConfig());
    toast({
      title: "Theme changed",
      description: `${themes[theme].name} theme applied`,
    });
  };

  const handleAddTable = () => {
    const newTable: Table = {
      id: tables.length + 1,
      number: tables.length + 1,
      status: "free",
    };
    const updatedTables = [...tables, newTable];
    setTables(updatedTables);
    orderService.saveTables(updatedTables);
    toast({
      title: "Table added",
      description: `Table ${newTable.number} has been created`,
    });
  };

  const handleTableClick = (table: Table) => {
    // Allow clicking any table (free, occupied, or paid) to view/edit order
    navigate(`/order/${table.id}`);
  };

  const handleLogout = () => {
    sessionService.clearSession();
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
    navigate("/register", { replace: true });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Workspace Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/workspace-bg.jpg)',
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
        
        {/* Subtle Geometric Shapes - Theme based */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className={`absolute top-20 -left-20 w-96 h-96 ${themeConfig.colors.shape1} rounded-full blur-3xl`} />
          <div className={`absolute bottom-20 -right-20 w-80 h-80 ${themeConfig.colors.shape2} rounded-full blur-3xl`} />
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 ${themeConfig.colors.shape3} rounded-full blur-3xl`} />
        </div>

        {/* Very subtle shimmer effect - Theme based */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent ${themeConfig.colors.shimmer} to-transparent -skew-x-12 animate-shimmer`} />
      </div>

      {/* Glass Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between relative">
          {/* Glass inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="rounded-full bg-slate-700/40 p-2 ring-2 ring-white/20 backdrop-blur-sm border border-slate-600/30">
              <Store className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-lg">
                {session?.businessName || "My Restaurant"}
              </h1>
              <p className="text-sm text-white/80 drop-shadow">Point of Sale</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                size="icon" 
                variant="ghost"
                className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white relative z-10"
              >
                <Settings className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 w-80"
            >
              {/* Business Info Section */}
              {session && (
                <>
                  <DropdownMenuLabel className="text-white font-semibold flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Business Information
                  </DropdownMenuLabel>
                  <div className="px-2 py-2 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-white/80">
                      <User className="h-4 w-4 text-white/60" />
                      <span className="font-medium">{session.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/80">
                      <Building2 className="h-4 w-4 text-white/60" />
                      <span>{session.businessType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/80">
                      <Phone className="h-4 w-4 text-white/60" />
                      <span>{session.phoneNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/60">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {formatDate(session.registeredAt)}</span>
                    </div>
                  </div>
                  <DropdownMenuSeparator className="bg-white/20" />
                </>
              )}

              {/* Theme Selector */}
              <DropdownMenuLabel className="text-white font-semibold flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Theme
              </DropdownMenuLabel>
              <div className="px-2 py-2 space-y-2">
                {(Object.keys(themes) as Theme[]).map((theme) => {
                  const config = themes[theme];
                  const isActive = currentTheme === theme;
                  return (
                    <div
                      key={theme}
                      onClick={() => handleThemeChange(theme)}
                      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${
                        isActive
                          ? "bg-white/20 border border-white/30"
                          : "bg-white/5 hover:bg-white/10 border border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Color Preview */}
                        <div className="flex gap-1">
                          {theme === "simple" && (
                            <>
                              <div className="w-4 h-4 rounded-full bg-gray-600 border border-gray-500"></div>
                              <div className="w-4 h-4 rounded-full bg-gray-500 border border-gray-400"></div>
                              <div className="w-4 h-4 rounded-full bg-gray-400 border border-gray-300"></div>
                            </>
                          )}
                          {theme === "modern" && (
                            <>
                              <div className="w-4 h-4 rounded-full bg-cyan-600 border border-cyan-500"></div>
                              <div className="w-4 h-4 rounded-full bg-blue-600 border border-blue-500"></div>
                              <div className="w-4 h-4 rounded-full bg-cyan-500 border border-cyan-400"></div>
                            </>
                          )}
                          {theme === "premium" && (
                            <>
                              <div className="w-4 h-4 rounded-full bg-amber-600 border border-amber-500"></div>
                              <div className="w-4 h-4 rounded-full bg-yellow-600 border border-yellow-500"></div>
                              <div className="w-4 h-4 rounded-full bg-amber-500 border border-amber-400"></div>
                            </>
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{config.name}</div>
                          <div className="text-xs text-white/60">{config.description}</div>
                        </div>
                      </div>
                      {isActive && (
                        <Check className="h-4 w-4 text-white" />
                      )}
                    </div>
                  );
                })}
              </div>
              <DropdownMenuSeparator className="bg-white/20" />

              {/* Actions */}
              <DropdownMenuLabel className="text-white font-semibold">Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-white focus:bg-white/20 focus:text-white cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white drop-shadow-lg">Table Management</h2>
          <p className="text-white/80 drop-shadow">Select a table to take orders</p>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tables.map((table) => (
            <div
              key={table.id}
              onClick={() => handleTableClick(table)}
              className="cursor-pointer"
            >
              <TableCard
                id={table.id}
                number={table.number}
                status={table.status}
              />
            </div>
          ))}
        </div>
      </main>

      {/* Floating Add Button */}
      <Button
        onClick={handleAddTable}
        className={`fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-2xl ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} z-40 backdrop-blur-sm`}
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <BottomNav />
    </div>
  );
};

export default Index;
