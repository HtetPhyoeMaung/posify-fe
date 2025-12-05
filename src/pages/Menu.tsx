import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const Menu = () => {
  const [products] = useState<Product[]>([
    { id: 1, name: "Burger", category: "Food", price: 12.99 },
    { id: 2, name: "Pizza", category: "Food", price: 15.99 },
    { id: 3, name: "Pasta", category: "Food", price: 13.99 },
    { id: 4, name: "Cola", category: "Drink", price: 3.99 },
    { id: 5, name: "Coffee", category: "Drink", price: 4.50 },
    { id: 6, name: "Juice", category: "Drink", price: 5.99 },
    { id: 7, name: "Delivery", category: "Service", price: 8.00 },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  const filterProducts = (category?: string) => {
    let filtered = products;
    
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }
    
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  };

  const handleEdit = (product: Product) => {
    toast({
      title: "Edit Product",
      description: `Editing ${product.name}`,
    });
  };

  const handleDelete = (product: Product) => {
    toast({
      title: "Delete Product",
      description: `${product.name} deleted`,
      variant: "destructive",
    });
  };

  const handleAddProduct = () => {
    toast({
      title: "Add Product",
      description: "Opening product form",
    });
  };

  return (
    <div className="min-h-screen pb-20 bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-card-foreground">Menu Management</h1>
          <p className="text-sm text-muted-foreground">Manage your products and services</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="food">Food</TabsTrigger>
            <TabsTrigger value="drink">Drink</TabsTrigger>
            <TabsTrigger value="service">Service</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3">
            {filterProducts().map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product)}
              />
            ))}
          </TabsContent>

          <TabsContent value="food" className="space-y-3">
            {filterProducts("Food").map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product)}
              />
            ))}
          </TabsContent>

          <TabsContent value="drink" className="space-y-3">
            {filterProducts("Drink").map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product)}
              />
            ))}
          </TabsContent>

          <TabsContent value="service" className="space-y-3">
            {filterProducts("Service").map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onEdit={() => handleEdit(product)}
                onDelete={() => handleDelete(product)}
              />
            ))}
          </TabsContent>
        </Tabs>
      </main>

      {/* Floating Add Button */}
      <Button
        onClick={handleAddProduct}
        className="fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-40"
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <BottomNav />
    </div>
  );
};

export default Menu;
