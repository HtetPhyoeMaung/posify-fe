import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState, useEffect } from "react";
import { orderService, OrderItem } from "@/lib/orders";
import { toast } from "@/hooks/use-toast";
import { themeService, Theme } from "@/lib/theme";

const Checkout = () => {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const tableIdNum = tableId ? parseInt(tableId, 10) : 0;
  
  // Get order from state or from storage
  const stateOrder = location.state?.orderItems ? location.state : null;
  const [orderItems, setOrderItems] = useState<OrderItem[]>(stateOrder?.orderItems || []);
  const [notes, setNotes] = useState<string>(stateOrder?.notes || "");
  const [showSuccess, setShowSuccess] = useState(false);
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

  // Load order from storage if not in state
  useEffect(() => {
    if (!stateOrder && tableIdNum) {
      const savedOrder = orderService.getOrderByTable(tableIdNum);
      if (savedOrder) {
        setOrderItems(savedOrder.orderItems);
        setNotes(savedOrder.notes);
      }
    }
  }, [tableIdNum, stateOrder]);

  const getSubtotal = () => {
    return orderItems.reduce(
      (sum: number, item: OrderItem) => sum + item.price * item.quantity,
      0
    );
  };

  const handleMarkAsPaid = () => {
    if (!tableIdNum) return;
    
    // Update table status to paid
    orderService.updateTableStatus(tableIdNum, "paid");
    
    // Delete the order
    orderService.deleteOrder(tableIdNum);
    
    toast({
      title: "Payment Recorded",
      description: `Table ${tableId} has been marked as paid`,
    });
    
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate("/");
  };

  const handleBackToOrder = () => {
    navigate(`/order/${tableId}`);
  };

  return (
    <div className="min-h-screen pb-6 relative overflow-hidden">
      {/* Restaurant Checkout Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/restaurant-checkout.jpg)',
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
            onClick={() => navigate(-1)}
            className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white drop-shadow-lg">Checkout</h1>
            <p className="text-sm text-white/80 drop-shadow">Table {tableId}</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 relative z-10">
        <Card className="p-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
          {/* Glass inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
          <div className="relative z-10">
          <h2 className="text-xl font-semibold mb-6 text-white drop-shadow-lg">Order Details</h2>

          {/* Order Items */}
          <div className="space-y-3 mb-6">
            {orderItems.map((item: OrderItem) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-white/20">
                <div className="flex-1">
                  <p className="font-medium text-white drop-shadow">{item.name}</p>
                  <p className="text-sm text-white/70 drop-shadow">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-white drop-shadow-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Notes */}
          {notes && (
            <div className="mb-6 p-4 backdrop-blur-sm bg-white/10 rounded-lg border border-white/20">
              <p className="text-sm font-medium text-white/80 mb-1 drop-shadow">Special Notes:</p>
              <p className="text-white drop-shadow">{notes}</p>
            </div>
          )}

          {/* Total */}
          <div className="border-t-2 border-white/20 pt-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-white drop-shadow-lg">Total</span>
              <span className="text-3xl font-bold text-white drop-shadow-lg">
                ${getSubtotal().toFixed(2)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              onClick={handleMarkAsPaid} 
              className={`w-full h-12 text-lg ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} backdrop-blur-sm`}
            >
              Mark as Paid
            </Button>
            <Button 
              onClick={handleBackToOrder} 
              className="w-full backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
            >
              Back to Order
            </Button>
          </div>
          </div>
        </Card>
      </main>

      {/* Success Dialog */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10">
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-green-400" />
            </div>
            <AlertDialogTitle className="text-center text-2xl text-white drop-shadow-lg">
              Payment Recorded Successfully!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg text-white/80 drop-shadow">
              Table {tableId} has been marked as paid and is now available.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
              onClick={handleSuccessClose} 
              className={`w-full ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} backdrop-blur-sm`}
            >
              Done
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Checkout;
