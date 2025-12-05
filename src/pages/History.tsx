import { useState, useEffect } from "react";
import { Lock, Play, X } from "lucide-react";
import { themeService, Theme } from "@/lib/theme";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BottomNav from "@/components/BottomNav";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Transaction {
  id: number;
  date: string;
  table: number;
  amount: number;
  items: number;
  orderItems: OrderItem[];
}

const History = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showAdDialog, setShowAdDialog] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showOrderDialog, setShowOrderDialog] = useState(false);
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

  const mockHistory: Transaction[] = [
    { 
      id: 1, 
      date: "2025-01-15", 
      table: 3, 
      amount: 45.50, 
      items: 4,
      orderItems: [
        { id: 1, name: "Burger", price: 12.99, quantity: 2 },
        { id: 2, name: "Cola", price: 3.99, quantity: 1 },
        { id: 3, name: "Coffee", price: 4.50, quantity: 1 },
      ]
    },
    { 
      id: 2, 
      date: "2025-01-15", 
      table: 1, 
      amount: 32.99, 
      items: 3,
      orderItems: [
        { id: 1, name: "Pizza", price: 15.99, quantity: 1 },
        { id: 2, name: "Juice", price: 5.99, quantity: 1 },
        { id: 3, name: "Coffee", price: 4.50, quantity: 2 },
      ]
    },
    { 
      id: 3, 
      date: "2025-01-14", 
      table: 5, 
      amount: 78.25, 
      items: 6,
      orderItems: [
        { id: 1, name: "Pasta", price: 13.99, quantity: 2 },
        { id: 2, name: "Burger", price: 12.99, quantity: 2 },
        { id: 3, name: "Cola", price: 3.99, quantity: 2 },
      ]
    },
    { 
      id: 4, 
      date: "2025-01-14", 
      table: 2, 
      amount: 54.00, 
      items: 5,
      orderItems: [
        { id: 1, name: "Pizza", price: 15.99, quantity: 2 },
        { id: 2, name: "Juice", price: 5.99, quantity: 1 },
        { id: 3, name: "Coffee", price: 4.50, quantity: 2 },
      ]
    },
  ];

  const handleWatchAd = () => {
    setShowAdDialog(true);
  };

  const handleAdComplete = () => {
    setIsUnlocked(true);
    setShowAdDialog(false);
  };

  const handleTransactionClick = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowOrderDialog(true);
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* History Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/history.jpg)',
        }}
      >
        {/* Dark Overlay for better contrast */}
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
        <div className="max-w-7xl mx-auto px-4 py-4 relative z-10">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">Transaction History</h1>
          <p className="text-sm text-white/80 drop-shadow">View past orders and sales</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {!isUnlocked ? (
          <Card className="p-8 text-center backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
            {/* Glass inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
            <div className="relative z-10">
              <Lock className="h-16 w-16 mx-auto mb-4 text-white/70" />
              <h2 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">
                History Locked
              </h2>
              <p className="text-white/80 mb-6 drop-shadow">
                Watch a short ad to unlock transaction history for 24 hours
              </p>
              <Button 
                onClick={handleWatchAd} 
                size="lg" 
                className={`gap-2 ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border}`}
              >
                <Play className="h-5 w-5" />
                Watch Ad to Unlock
              </Button>
              <p className="text-sm text-white/70 mt-4 drop-shadow">
                Or upgrade to Premium for unlimited access
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Recent Transactions</h2>
              <span className="text-sm text-white/80 drop-shadow">Last 7 days</span>
            </div>

            {mockHistory.map((transaction) => (
              <Card 
                key={transaction.id} 
                onClick={() => handleTransactionClick(transaction)}
                className="p-4 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden relative hover:bg-white/20 hover:scale-[1.02] transition-all cursor-pointer"
              >
                {/* Glass inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
                <div className="flex justify-between items-start relative z-10">
                  <div>
                    <p className="font-semibold text-white drop-shadow">
                      Table {transaction.table}
                    </p>
                    <p className="text-sm text-white/70 drop-shadow">
                      {transaction.items} items • {transaction.date}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-white drop-shadow-lg">
                    ${transaction.amount.toFixed(2)}
                  </span>
                </div>
              </Card>
            ))}

            <div className="text-center py-4">
              <p className="text-sm text-white/70 drop-shadow">
                Showing {mockHistory.length} transactions
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Ad Dialog */}
      <AlertDialog open={showAdDialog} onOpenChange={setShowAdDialog}>
        <AlertDialogContent className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white drop-shadow-lg">Advertisement</AlertDialogTitle>
            <AlertDialogDescription>
              <div className="my-8 p-12 backdrop-blur-sm bg-white/10 rounded-lg text-center border border-white/20">
                <p className="text-lg font-semibold text-white drop-shadow">
                  [Ad Content]
                </p>
                <p className="text-sm text-white/70 mt-2 drop-shadow">
                  Simulated advertisement
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction 
              onClick={handleAdComplete}
              className={`${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border}`}
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Order Details Dialog */}
      <Dialog open={showOrderDialog} onOpenChange={setShowOrderDialog}>
        <DialogContent 
          className="max-w-2xl shadow-2xl [&>button]:text-white [&>button]:hover:bg-white/20 [&>button]:border-white/20"
          style={{
            backgroundColor: 'rgb(15 23 42)', // slate-900
            borderColor: 'rgba(255, 255, 255, 0.3)',
            color: 'white',
          }}
        >
          {/* Glass inner glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-lg" />
          <DialogHeader className="relative z-10">
            <DialogTitle className="text-white drop-shadow-lg text-2xl font-bold">
              Order Details - Table {selectedTransaction?.table}
            </DialogTitle>
            <DialogDescription className="text-white/80 drop-shadow mt-2">
              {selectedTransaction?.date} • {selectedTransaction?.items} items
            </DialogDescription>
          </DialogHeader>
          
          <div className="relative z-10 space-y-4 mt-4">
            {/* Order Items */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedTransaction?.orderItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex justify-between items-center py-3 border-b border-white/20 backdrop-blur-sm bg-white/5 rounded-lg px-4"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-white drop-shadow">{item.name}</p>
                    <p className="text-sm text-white/70 drop-shadow">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-white drop-shadow-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t-2 border-white/20 pt-4 mt-4">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-white drop-shadow-lg">Total</span>
                <span className="text-3xl font-bold text-white drop-shadow-lg">
                  ${selectedTransaction?.amount.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6">
            <Button
              onClick={() => setShowOrderDialog(false)}
              className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 hover:from-purple-700 hover:via-blue-700 hover:to-pink-700 text-white border-0"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
};

export default History;
