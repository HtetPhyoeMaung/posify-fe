import { useState } from "react";
import { Lock, Play } from "lucide-react";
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
import BottomNav from "@/components/BottomNav";

const History = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showAdDialog, setShowAdDialog] = useState(false);

  const mockHistory = [
    { id: 1, date: "2025-01-15", table: 3, amount: 45.50, items: 4 },
    { id: 2, date: "2025-01-15", table: 1, amount: 32.99, items: 3 },
    { id: 3, date: "2025-01-14", table: 5, amount: 78.25, items: 6 },
    { id: 4, date: "2025-01-14", table: 2, amount: 54.00, items: 5 },
  ];

  const handleWatchAd = () => {
    setShowAdDialog(true);
  };

  const handleAdComplete = () => {
    setIsUnlocked(true);
    setShowAdDialog(false);
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-card-foreground">Transaction History</h1>
          <p className="text-sm text-muted-foreground">View past orders and sales</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {!isUnlocked ? (
          <Card className="p-8 text-center">
            <Lock className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-bold mb-2 text-card-foreground">
              History Locked
            </h2>
            <p className="text-muted-foreground mb-6">
              Watch a short ad to unlock transaction history for 24 hours
            </p>
            <Button onClick={handleWatchAd} size="lg" className="gap-2">
              <Play className="h-5 w-5" />
              Watch Ad to Unlock
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Or upgrade to Premium for unlimited access
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Recent Transactions</h2>
              <span className="text-sm text-muted-foreground">Last 7 days</span>
            </div>

            {mockHistory.map((transaction) => (
              <Card key={transaction.id} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-card-foreground">
                      Table {transaction.table}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.items} items • {transaction.date}
                    </p>
                  </div>
                  <span className="text-lg font-bold text-primary">
                    ${transaction.amount.toFixed(2)}
                  </span>
                </div>
              </Card>
            ))}

            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">
                Showing {mockHistory.length} transactions
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Ad Dialog */}
      <AlertDialog open={showAdDialog} onOpenChange={setShowAdDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Advertisement</AlertDialogTitle>
            <AlertDialogDescription>
              <div className="my-8 p-12 bg-muted rounded-lg text-center">
                <p className="text-lg font-semibold text-card-foreground">
                  [Ad Content]
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Simulated advertisement
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleAdComplete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <BottomNav />
    </div>
  );
};

export default History;
