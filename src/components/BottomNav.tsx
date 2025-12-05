import { useState, useEffect } from "react";
import { NavLink } from "@/components/NavLink";
import { LayoutGrid, Menu, History, BarChart3, CreditCard } from "lucide-react";
import { themeService, Theme } from "@/lib/theme";

const BottomNav = () => {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => themeService.getTheme());
  const themeConfig = themeService.getThemeConfig();

  // Listen for theme changes
  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<Theme>) => {
      setCurrentTheme(e.detail);
    };
    window.addEventListener("themechange", handleThemeChange as EventListener);
    return () => {
      window.removeEventListener("themechange", handleThemeChange as EventListener);
    };
  }, []);

  // Get updated config when theme changes
  const activeThemeConfig = themeService.getThemeConfig();
  const navItems = [
    { to: "/", icon: LayoutGrid, label: "Tables" },
    { to: "/menu", icon: Menu, label: "Menu" },
    { to: "/history", icon: History, label: "History" },
    { to: "/analytics", icon: BarChart3, label: "Analytics" },
    { to: "/subscription", icon: CreditCard, label: "Subscription" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-t border-white/20 dark:border-white/10 z-50">
      {/* Glass inner glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent pointer-events-none" />
      
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2 relative z-10">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            className="flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all hover:bg-white/20 backdrop-blur-sm text-white/70"
            activeClassName={`text-white ${activeThemeConfig.colors.primary} backdrop-blur-sm border ${activeThemeConfig.colors.borderActive}`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium drop-shadow">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
