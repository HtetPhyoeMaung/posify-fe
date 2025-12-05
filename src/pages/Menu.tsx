import { useState, useEffect } from "react";
import { Plus, Search } from "lucide-react";
import { themeService, Theme } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard";
import BottomNav from "@/components/BottomNav";
import { toast } from "@/hooks/use-toast";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image?: string;
  description?: string;
}

const Menu = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Burger", category: "Food", price: 12.99, image: "/menu/burger.jpg", description: "Juicy beef burger with fresh vegetables" },
    { id: 2, name: "Pizza", category: "Food", price: 15.99, image: "/menu/pizza.jpg", description: "Classic Italian pizza with premium toppings" },
    { id: 3, name: "Pasta", category: "Food", price: 13.99, image: "/menu/pasta.jpg", description: "Fresh pasta with rich sauce" },
    { id: 4, name: "Cola", category: "Drink", price: 3.99, image: "/menu/cola.jpg", description: "Refreshing cola drink" },
    { id: 5, name: "Coffee", category: "Drink", price: 4.50, image: "/menu/coffee.jpg", description: "Premium coffee blend" },
    { id: 6, name: "Juice", category: "Drink", price: 5.99, image: "/menu/juice.jpg", description: "Fresh fruit juice" },
    { id: 7, name: "Delivery", category: "Service", price: 8.00, description: "Home delivery service" },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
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

  const availableImages = [
    { value: "/menu/burger.jpg", label: "Burger" },
    { value: "/menu/pizza.jpg", label: "Pizza" },
    { value: "/menu/pasta.jpg", label: "Pasta" },
    { value: "/menu/cola.jpg", label: "Cola" },
    { value: "/menu/coffee.jpg", label: "Coffee" },
    { value: "/menu/juice.jpg", label: "Juice" },
  ];

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = (product: Product) => {
    setProductToDelete(product);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      setProducts(products.filter((p) => p.id !== productToDelete.id));
      toast({
        title: "Product deleted",
        description: `${productToDelete.name} has been deleted`,
        variant: "destructive",
      });
      setProductToDelete(null);
    }
    setShowDeleteDialog(false);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsDialogOpen(true);
    console.log("Add product clicked, dialog should open");
  };

  const handleSaveProduct = (formData: Omit<Product, "id">) => {
    if (editingProduct) {
      // Update existing product
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id ? { ...editingProduct, ...formData } : p
        )
      );
      toast({
        title: "Product updated",
        description: `${formData.name} has been updated`,
      });
    } else {
      // Add new product
      const newProduct: Product = {
        id: Math.max(...products.map((p) => p.id), 0) + 1,
        ...formData,
      };
      setProducts([...products, newProduct]);
      toast({
        title: "Product added",
        description: `${formData.name} has been added`,
      });
    }
    setIsDialogOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Menu Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/menu-backgroud.jpg)',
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
        <div className="max-w-7xl mx-auto px-4 py-4 relative z-10">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">Menu Management</h1>
          <p className="text-sm text-white/80 drop-shadow">Manage your products and services</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-5 w-5 z-10" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full justify-start mb-6 backdrop-blur-sm bg-white/10 border border-white/20">
            <TabsTrigger value="all" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">All</TabsTrigger>
            <TabsTrigger value="food" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Food</TabsTrigger>
            <TabsTrigger value="drink" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Drink</TabsTrigger>
            <TabsTrigger value="service" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white">Service</TabsTrigger>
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
        className={`fixed bottom-24 right-6 h-14 w-14 rounded-full shadow-2xl ${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} z-40 backdrop-blur-sm`}
        size="icon"
      >
        <Plus className="h-6 w-6" />
      </Button>

      {/* Product Dialog */}
      <ProductDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        product={editingProduct}
        onSave={handleSaveProduct}
        availableImages={availableImages}
        themeConfig={themeConfig}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent 
          className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10"
          style={{
            backgroundColor: 'rgb(15 23 42)', // slate-900
            borderColor: 'rgba(255, 255, 255, 0.3)',
            color: 'white',
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white drop-shadow-lg text-2xl">
              Delete Product
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/80 drop-shadow mt-2">
              Are you sure you want to delete <span className="font-semibold text-white">{productToDelete?.name}</span>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel
              onClick={() => {
                setShowDeleteDialog(false);
                setProductToDelete(null);
              }}
              className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-0"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <BottomNav />
    </div>
  );
};

// Product Dialog Component
interface ProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onSave: (data: Omit<Product, "id">) => void;
  availableImages: { value: string; label: string }[];
  themeConfig: ReturnType<typeof themeService.getThemeConfig>;
}

const ProductDialog = ({
  open,
  onOpenChange,
  product,
  onSave,
  availableImages,
  themeConfig,
}: ProductDialogProps) => {
  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: "",
    category: "Food",
    price: 0,
    image: "",
    description: "",
  });

  // Update form when product changes or dialog opens
  useEffect(() => {
    if (open) {
      if (product) {
        setFormData({
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image || "",
          description: product.description || "",
        });
      } else {
        // Reset form for new product
        setFormData({
          name: "",
          category: "Food",
          price: 0,
          image: "",
          description: "",
        });
      }
    }
  }, [product, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.name.trim()) {
      toast({
        title: "Validation error",
        description: "Please enter a product name",
        variant: "destructive",
      });
      return;
    }
    if (formData.price <= 0) {
      toast({
        title: "Validation error",
        description: "Please enter a valid price greater than 0",
        variant: "destructive",
      });
      return;
    }
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            {product ? "Edit Product" : "Add New Product"}
          </DialogTitle>
          <DialogDescription className="text-white/80 drop-shadow mt-2">
            {product
              ? "Update product information"
              : "Fill in the details to add a new product"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            {/* Product Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/90 font-medium">
                Product Name <span className="text-red-400">*</span>
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter product name"
                className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
                required
              />
            </div>

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price" className="text-white/90 font-medium">
                Price ($) <span className="text-red-400">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })
                }
                placeholder="0.00"
                className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-white/90 font-medium">
                Category <span className="text-red-400">*</span>
              </Label>
              <Select
                value={formData.category}
                onValueChange={(value) =>
                  setFormData({ ...formData, category: value })
                }
              >
                <SelectTrigger
                  id="category"
                  className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white"
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/20 dark:bg-black/40 border-white/30 text-white">
                  <SelectItem value="Food" className="text-white focus:bg-white/20">
                    Food
                  </SelectItem>
                  <SelectItem value="Drink" className="text-white focus:bg-white/20">
                    Drink
                  </SelectItem>
                  <SelectItem value="Service" className="text-white focus:bg-white/20">
                    Service
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Image */}
            <div className="space-y-2">
              <Label htmlFor="image" className="text-white/90 font-medium">
                Product Image
              </Label>
              <Select
                value={formData.image || "none"}
                onValueChange={(value) =>
                  setFormData({ ...formData, image: value === "none" ? "" : value })
                }
              >
                <SelectTrigger
                  id="image"
                  className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white"
                >
                  <SelectValue placeholder="Select image" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-xl bg-white/20 dark:bg-black/40 border-white/30 text-white">
                  <SelectItem value="none" className="text-white focus:bg-white/20">
                    No Image
                  </SelectItem>
                  {availableImages.map((img) => (
                    <SelectItem
                      key={img.value}
                      value={img.value}
                      className="text-white focus:bg-white/20"
                    >
                      {img.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-white/90 font-medium">
              Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter product description (optional)"
              rows={3}
              className="backdrop-blur-sm bg-white/20 dark:bg-black/30 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30 focus:border-white/50"
            />
          </div>

          {/* Image Preview */}
          {formData.image && (
            <div className="space-y-2">
              <Label className="text-white/90 font-medium">Preview</Label>
              <div className="relative w-full h-48 rounded-lg overflow-hidden border border-white/20">
                <img
                  src={formData.image}
                  alt={formData.name || "Product preview"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="backdrop-blur-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={`${themeConfig.colors.primary} ${themeConfig.colors.primaryHover} text-white border ${themeConfig.colors.border} backdrop-blur-sm`}
            >
              {product ? "Update" : "Create"} Product
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Menu;
