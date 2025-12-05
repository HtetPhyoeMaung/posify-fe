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
import { useState } from "react";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Checkout = () => {
  const { tableId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { orderItems = [], notes = "" } = location.state || {};
  const [showSuccess, setShowSuccess] = useState(false);

  const getSubtotal = () => {
    return orderItems.reduce(
      (sum: number, item: OrderItem) => sum + item.price * item.quantity,
      0
    );
  };

  const handleMarkAsPaid = () => {
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-card-foreground">Checkout</h1>
            <p className="text-sm text-muted-foreground">Table {tableId}</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-card-foreground">Order Details</h2>

          {/* Order Items */}
          <div className="space-y-3 mb-6">
            {orderItems.map((item: OrderItem) => (
              <div key={item.id} className="flex justify-between items-center py-2 border-b border-border">
                <div className="flex-1">
                  <p className="font-medium text-card-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)} × {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-primary">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Notes */}
          {notes && (
            <div className="mb-6 p-4 bg-muted rounded-lg">
              <p className="text-sm font-medium text-muted-foreground mb-1">Special Notes:</p>
              <p className="text-card-foreground">{notes}</p>
            </div>
          )}

          {/* Total */}
          <div className="border-t-2 border-border pt-4 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-card-foreground">Total</span>
              <span className="text-3xl font-bold text-primary">
                ${getSubtotal().toFixed(2)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button onClick={handleMarkAsPaid} className="w-full h-12 text-lg">
              Mark as Paid
            </Button>
            <Button onClick={() => navigate(-1)} variant="outline" className="w-full">
              Back to Order
            </Button>
          </div>
        </Card>
      </main>

      {/* Success Dialog */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="h-16 w-16 text-success" />
            </div>
            <AlertDialogTitle className="text-center text-2xl">
              Payment Recorded Successfully!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg">
              Table {tableId} has been marked as paid and is now available.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleSuccessClose} className="w-full">
              Done
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Checkout;
