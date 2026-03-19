import { useState } from 'react';
import { Store, Package } from 'lucide-react';
import { ProductCard } from '@/components/custom/ProductCard';
import { StockUpdateDialog } from '@/components/custom/StockUpdateDialog'; // <-- Import the new dialog
import { FilterBar } from '@/components/custom/FilterBar';
import { useAppContext } from '@/contexts/AppContext';
import type { Product, ProductFormData } from '@/types/product';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function ShopPage() {
  const { filteredProducts, viewMode, updateProduct } = useAppContext();
  
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
  };

  const handleStockUpdate = (formData: ProductFormData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      toast.success(`Stock updated for "${formData.name}"`);
    }
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 via-yellow-500 to-amber-600 dark:from-amber-600 dark:via-yellow-600 dark:to-amber-700">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="container mx-auto px-4 py-12 sm:py-16 relative">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-3 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
              <Store className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              Memento World
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Browse our premium collection of trophies, medals, shields, and awards
            </p>
            <div className="mt-6 flex items-center justify-center gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                <span className="font-medium">{filteredProducts.length} Products</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <FilterBar />
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted mb-4">
              <Package className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground max-w-md">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        ) : (
          <div className={cn(
            "grid gap-6",
            viewMode === 'grid' 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
              : "grid-cols-1 max-w-4xl mx-auto"
          )}>
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard
                  product={product}
                  viewMode={viewMode}
                  onEdit={() => handleEditClick(product)}
                  onDelete={() => {}} 
                  showActions={true}
                  showDelete={false} 
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Restricted Stock Update Dialog instead of full ProductForm */}
      <StockUpdateDialog
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        onSubmit={handleStockUpdate}
        product={editingProduct}
      />
    </div>
  );
}

export default ShopPage;