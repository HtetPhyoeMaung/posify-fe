import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OrderItem from "@/components/OrderItem";
import { toast } from "@/hooks/use-toast";
import { orderService } from "@/lib/orders";
import { themeService, Theme } from "@/lib/theme";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: string;
}

interface OrderItemType {
  id: number;
  name: string;
  price: number;
  quantity: number;
  isNew?: boolean; // Track if item was added after loading existing order
}

const OrderTaking = () => {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const tableIdNum = tableId ? parseInt(tableId, 10) : 0;

  const menuItems: MenuItem[] = [
    { id: 1, name: "Burger", price: 12.99, category: "Food" },
    { id: 2, name: "Pizza", price: 15.99, category: "Food" },
    { id: 3, name: "Pasta", price: 13.99, category: "Food" },
    { id: 4, name: "Cola", price: 3.99, category: "Drink" },
    { id: 5, name: "Coffee", price: 4.50, category: "Drink" },
    { id: 6, name: "Juice", price: 5.99, category: "Drink" },
  ];

  const [orderItems, setOrderItems] = useState<OrderItemType[]>([]);
  const [originalOrderItems, setOriginalOrderItems] = useState<OrderItemType[]>([]); // Track original items
  const [notes, setNotes] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [hasExistingOrder, setHasExistingOrder] = useState(false);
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

  // Load existing order if table is occupied
  useEffect(() => {
    if (tableIdNum) {
      const existingOrder = orderService.getOrderByTable(tableIdNum);
      if (existingOrder) {
        // Mark all existing items as not new
        const existingItems = existingOrder.orderItems.map(item => ({ ...item, isNew: false }));
        setOrderItems(existingItems);
        setOriginalOrderItems(existingItems); // Store original state
        setNotes(existingOrder.notes);
        setHasExistingOrder(true);
      } else {
        // Reset if no existing order
        setOrderItems([]);
        setOriginalOrderItems([]);
        setNotes("");
        setHasExistingOrder(false);
      }
    }
  }, [tableIdNum]);

  // Get unique categories
  const categories = ["all", ...Array.from(new Set(menuItems.map(item => item.category)))];

  // Filter menu items based on search and category
  const filteredMenuItems = menuItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToOrder = (item: MenuItem) => {
    const existingItem = orderItems.find((oi) => oi.id === item.id);
    const wasInOriginal = originalOrderItems.some(oi => oi.id === item.id);
    
    if (existingItem) {
      // If item exists, increase quantity
      // Keep isNew status: if it wasn't in original, it stays new; if it was in original, it stays not new
      setOrderItems(
        orderItems.map((oi) =>
          oi.id === item.id 
            ? { ...oi, quantity: oi.quantity + 1, isNew: !wasInOriginal }
            : oi
        )
      );
    } else {
      // New item - mark as new only if it wasn't in original order
      setOrderItems([...orderItems, { ...item, quantity: 1, isNew: !wasInOriginal }]);
    }
    
    toast({
      title: "Item added",
      description: `${item.name} added to order`,
    });
  };

  const increaseQuantity = (id: number) => {
    const originalItem = originalOrderItems.find(oi => oi.id === id);
    
    setOrderItems(
      orderItems.map((item) => {
        if (item.id === id) {
          // If item was in original order, keep it as not new (even if quantity increased)
          // Only mark as new if it wasn't in original order
          const wasInOriginal = originalItem !== undefined;
          const newQuantity = item.quantity + 1;
          const isNew = !wasInOriginal;
          return { ...item, quantity: newQuantity, isNew };
        }
        return item;
      })
    );
  };

  const decreaseQuantity = (id: number) => {
    const item = orderItems.find((i) => i.id === id);
    const originalItem = originalOrderItems.find(oi => oi.id === id);
    
    if (item && item.quantity > 1) {
      const newQuantity = item.quantity - 1;
      // If item was in original order, keep it as not new
      // Only mark as new if it wasn't in original order
      const wasInOriginal = originalItem !== undefined;
      const isNew = !wasInOriginal;
      
      setOrderItems(
        orderItems.map((i) =>
          i.id === id ? { ...i, quantity: newQuantity, isNew } : i
        )
      );
    } else {
      // Remove item if quantity reaches 0
      setOrderItems(orderItems.filter((i) => i.id !== id));
    }
  };

  const getTotalPrice = () => {
    return orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleSaveOrder = () => {
    if (!tableIdNum) return;
    
    if (orderItems.length === 0) {
      toast({
        title: "Empty Order",
        description: "Please add items to the order before saving",
        variant: "destructive",
      });
      return;
    }

    // Remove isNew flag before saving (it's only for UI display)
    const itemsToSave = orderItems.map(({ isNew, ...item }) => item);
    
    // Save order and update table status
    orderService.saveOrder(tableIdNum, itemsToSave, notes);
    
    // Update original items to current state for next time
    setOriginalOrderItems(orderItems.map(({ isNew, ...item }) => item));
    
    // Clear isNew flags since everything is now "existing"
    setOrderItems(itemsToSave);
    
    toast({
      title: "Order Saved",
      description: `Order has been saved for Table ${tableId}`,
    });
    
    // Redirect to home page
    navigate("/");
  };

  const handleCheckout = () => {
    if (orderItems.length === 0) {
      toast({
        title: "Empty Order",
        description: "Please add items to the order before checkout",
        variant: "destructive",
      });
      return;
    }
    navigate(`/checkout/${tableId}`, { state: { orderItems, notes } });
  };

  const handleCancel = () => {
    // Just navigate back - unsaved changes will be lost
    navigate("/");
  };

  return (
    <div className="min-h-screen pb-6 relative overflow-hidden">
      {/* Table Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/table-backgroud.jpg)',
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

      {/* Glass Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/20 dark:border-white/10 relative">
        {/* Glass inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4 relative z-10">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate("/")}
            className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">Table {tableId}</h1>
            <p className="text-sm text-white/80 drop-shadow">
              {hasExistingOrder ? "Edit existing order" : "Take order"}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6 relative z-10">
        {/* Menu Items */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-white drop-shadow-lg">Menu</h2>
          
          {/* Search Bar */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-5 w-5 z-10" />
              <Input
                placeholder="Search products by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-4">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList className="w-full justify-start backdrop-blur-sm bg-white/10 border border-white/20">
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category} 
                    value={category}
                    className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white capitalize"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Menu Items List */}
          <div className="space-y-2">
            {filteredMenuItems.length === 0 ? (
              <Card className="p-8 text-center backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl">
                <p className="text-white/70 drop-shadow">No products found</p>
                <p className="text-sm text-white/50 drop-shadow mt-2">
                  Try adjusting your search or category filter
                </p>
              </Card>
            ) : (
              filteredMenuItems.map((item) => (
                <Card 
                  key={item.id} 
                  className="p-4 hover:shadow-2xl transition-all backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02]"
                >
                  {/* Glass inner glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
                  <div className="flex items-center justify-between relative z-10">
                    <div>
                      <h3 className="font-semibold text-white drop-shadow">{item.name}</h3>
                      <p className="text-sm text-white/70 drop-shadow">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-white drop-shadow">${item.price.toFixed(2)}</span>
                      <Button 
                        onClick={() => addToOrder(item)} 
                        size="sm"
                        className={`${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} backdrop-blur-sm`}
                      >
                        Add
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="md:sticky md:top-24 h-fit">
          <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
            {/* Glass inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
            <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="h-5 w-5 text-white" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Order Summary</h2>
              {hasExistingOrder && (
                <span className="ml-auto px-2 py-1 text-xs font-semibold bg-orange-500/30 text-orange-200 rounded-full border border-orange-500/50">
                  Existing Order
                </span>
              )}
            </div>

            {orderItems.length === 0 ? (
              <p className="text-center text-white/70 py-8 drop-shadow">No items in order</p>
            ) : (
              <>
                {hasExistingOrder && (
                  <div className="mb-3 p-2 backdrop-blur-sm bg-white/5 rounded-lg border border-white/10">
                    <p className="text-sm text-white/60 mb-1 drop-shadow italic">
                      You can add more items or modify the existing order
                    </p>
                    {orderItems.some(item => item.isNew) && (
                      <div className="flex items-center gap-2 text-xs text-white/50">
                        <span className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-slate-400/50"></div>
                          Existing: {orderItems.filter(item => !item.isNew).length}
                        </span>
                        <span className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-slate-300/50"></div>
                          New: {orderItems.filter(item => item.isNew).length}
                        </span>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Existing Order Items */}
                {hasExistingOrder && orderItems.some(item => !item.isNew) && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-px flex-1 bg-white/20"></div>
                      <span className="text-xs font-semibold text-white/70 px-2">EXISTING ORDER</span>
                      <div className="h-px flex-1 bg-white/20"></div>
                    </div>
                    <div className="space-y-2">
                      {orderItems
                        .filter(item => !item.isNew)
                        .map((item) => {
                          const originalItem = originalOrderItems.find(oi => oi.id === item.id);
                          const quantityIncreased = originalItem && item.quantity > originalItem.quantity;
                          return (
                            <div key={`existing-${item.id}`} className="relative">
                              <OrderItem
                                {...item}
                                onIncrease={() => increaseQuantity(item.id)}
                                onDecrease={() => decreaseQuantity(item.id)}
                              />
                            {/* Subtle border to indicate existing item */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-400/40 rounded-l"></div>
                              {/* Indicator if quantity was increased */}
                              {quantityIncreased && (
                                <div className="absolute top-1 right-1 px-1.5 py-0.5 text-xs font-semibold bg-yellow-500/30 text-yellow-200 rounded border border-yellow-500/50">
                                  +{item.quantity - (originalItem?.quantity || 0)}
                                </div>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                )}

                {/* New Items */}
                {orderItems.some(item => item.isNew) && (
                  <div className="mb-6">
                    {hasExistingOrder && orderItems.some(item => !item.isNew) && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-px flex-1 bg-white/20"></div>
                        <span className="text-xs font-semibold text-slate-300 px-2">NEW ITEMS</span>
                        <div className="h-px flex-1 bg-white/20"></div>
                      </div>
                    )}
                    <div className="space-y-2">
                      {orderItems
                        .filter(item => item.isNew)
                        .map((item) => (
                          <div key={`new-${item.id}`} className="relative">
                            <OrderItem
                              {...item}
                              onIncrease={() => increaseQuantity(item.id)}
                              onDecrease={() => decreaseQuantity(item.id)}
                            />
                            {/* Subtle border to indicate new item */}
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-300/50 rounded-l"></div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* All items if no existing order */}
                {!hasExistingOrder && (
                  <div className="space-y-2 mb-6">
                    {orderItems.map((item) => (
                      <OrderItem
                        key={item.id}
                        {...item}
                        onIncrease={() => increaseQuantity(item.id)}
                        onDecrease={() => decreaseQuantity(item.id)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}

            <div className="mb-4">
              <label className="text-sm font-medium text-white mb-2 block drop-shadow">
                Special Notes
              </label>
              <Textarea
                placeholder="e.g., less sugar, no ice..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
              />
            </div>

            <div className="border-t border-white/20 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-white drop-shadow">Total</span>
                <span className="text-2xl font-bold text-white drop-shadow-lg">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Button
                onClick={handleCheckout}
                className={`w-full ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} backdrop-blur-sm`}
                disabled={orderItems.length === 0}
              >
                Checkout
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  onClick={handleSaveOrder} 
                  className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                >
                  Save Order
                </Button>
                <Button 
                  onClick={handleCancel} 
                  className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                >
                  Cancel
                </Button>
              </div>
            </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderTaking;
