import { NavLink } from "@/components/NavLink";
import { LayoutGrid, Menu, History, BarChart3, CreditCard } from "lucide-react";

const BottomNav = () => {
  const navItems = [
    { to: "/", icon: LayoutGrid, label: "Tables" },
    { to: "/menu", icon: Menu, label: "Menu" },
    { to: "/history", icon: History, label: "History" },
    { to: "/analytics", icon: BarChart3, label: "Analytics" },
    { to: "/subscription", icon: CreditCard, label: "Premium" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            className="flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors hover:bg-muted"
            activeClassName="text-primary bg-primary/10"
          >
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
