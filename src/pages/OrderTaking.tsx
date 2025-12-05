import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import OrderItem from "@/components/OrderItem";
import { toast } from "@/hooks/use-toast";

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
}

const OrderTaking = () => {
  const { tableId } = useParams();
  const navigate = useNavigate();

  const menuItems: MenuItem[] = [
    { id: 1, name: "Burger", price: 12.99, category: "Food" },
    { id: 2, name: "Pizza", price: 15.99, category: "Food" },
    { id: 3, name: "Pasta", price: 13.99, category: "Food" },
    { id: 4, name: "Cola", price: 3.99, category: "Drink" },
    { id: 5, name: "Coffee", price: 4.50, category: "Drink" },
    { id: 6, name: "Juice", price: 5.99, category: "Drink" },
  ];

  const [orderItems, setOrderItems] = useState<OrderItemType[]>([]);
  const [notes, setNotes] = useState("");

  const addToOrder = (item: MenuItem) => {
    const existingItem = orderItems.find((oi) => oi.id === item.id);
    
    if (existingItem) {
      setOrderItems(
        orderItems.map((oi) =>
          oi.id === item.id ? { ...oi, quantity: oi.quantity + 1 } : oi
        )
      );
    } else {
      setOrderItems([...orderItems, { ...item, quantity: 1 }]);
    }
    
    toast({
      title: "Item added",
      description: `${item.name} added to order`,
    });
  };

  const increaseQuantity = (id: number) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    const item = orderItems.find((i) => i.id === id);
    if (item && item.quantity > 1) {
      setOrderItems(
        orderItems.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
      );
    } else {
      setOrderItems(orderItems.filter((i) => i.id !== id));
    }
  };

  const getTotalPrice = () => {
    return orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handleSaveOrder = () => {
    toast({
      title: "Order Saved",
      description: "Order has been saved for Table " + tableId,
    });
    navigate("/");
  };

  const handleCheckout = () => {
    navigate(`/checkout/${tableId}`, { state: { orderItems, notes } });
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-card-foreground">Table {tableId}</h1>
            <p className="text-sm text-muted-foreground">Take order</p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-2 gap-6">
        {/* Menu Items */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-foreground">Menu</h2>
          <div className="space-y-2">
            {menuItems.map((item) => (
              <Card key={item.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-card-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary">${item.price.toFixed(2)}</span>
                    <Button onClick={() => addToOrder(item)} size="sm">
                      Add
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="md:sticky md:top-24 h-fit">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-card-foreground">Order Summary</h2>
            </div>

            {orderItems.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No items in order</p>
            ) : (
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

            <div className="mb-4">
              <label className="text-sm font-medium text-card-foreground mb-2 block">
                Special Notes
              </label>
              <Textarea
                placeholder="e.g., less sugar, no ice..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-card-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Button
                onClick={handleCheckout}
                className="w-full"
                disabled={orderItems.length === 0}
              >
                Checkout
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button onClick={handleSaveOrder} variant="outline">
                  Save Order
                </Button>
                <Button onClick={handleCancel} variant="outline">
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderTaking;
