import { useState, useEffect } from 'react';
import { Plus, Package, Warehouse, Lock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ProductCard } from '@/components/custom/ProductCard';
import { ProductForm } from '@/components/custom/ProductForm';
import { FilterBar } from '@/components/custom/FilterBar';
import { StatsCards } from '@/components/custom/StatsCard';
import { DeleteConfirmDialog } from '@/components/custom/DeleteConfirmDialog';
import { useAppContext } from '@/contexts/AppContext';
import type { Product, ProductFormData } from '@/types/product';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export function GodownPage() {
  const { filteredProducts, viewMode, createProduct, updateProduct, deleteProduct } = useAppContext();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Dialog States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Check Session Storage on mount
  useEffect(() => {
    if (sessionStorage.getItem('godown_unlocked') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'meenuparu') { // <-- Change your password here
      setIsAuthenticated(true);
      sessionStorage.setItem('godown_unlocked', 'true');
      toast.success('Godown unlocked successfully');
    } else {
      setAuthError('Incorrect master password');
      setPassword('');
    }
  };

  // ------------------------------------------------------------------
  // If NOT authenticated, render the lock screen instead of the Godown
  // ------------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 shadow-xl shadow-amber-500/10 border-amber-200 dark:border-amber-900/50">
          <div className="flex flex-col items-center mb-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-yellow-600 shadow-lg shadow-amber-500/20 mb-4">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold">Godown Access</h2>
            <p className="text-sm text-muted-foreground mt-2">
              Enter the master password to access inventory controls.
            </p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setAuthError('');
                }}
                className={cn(authError && "border-destructive focus-visible:ring-destructive")}
                autoFocus
              />
              {authError && (
                <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3"/> {authError}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white hover:from-amber-600 hover:to-yellow-700">
              Unlock Godown
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  // Handle form actions
  const handleAddProduct = () => { setEditingProduct(null); setIsFormOpen(true); };
  const handleEditProduct = (product: Product) => { setEditingProduct(product); setIsFormOpen(true); };
  const handleDeleteClick = (product: Product) => { setDeletingProduct(product); setIsDeleteDialogOpen(true); };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      toast.success(`"${deletingProduct.name}" has been deleted`);
      setDeletingProduct(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleFormSubmit = (formData: ProductFormData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      toast.success(`"${formData.name}" has been updated`);
    } else {
      createProduct(formData);
      toast.success(`"${formData.name}" has been added`);
    }
    setEditingProduct(null);
  };

  const handleFormClose = () => { setIsFormOpen(false); setEditingProduct(null); };

  // Render normal Godown page
  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 shadow-lg shadow-amber-500/20">
                <Warehouse className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Godown</h1>
                <p className="text-sm text-muted-foreground">Manage your inventory and products</p>
              </div>
            </div>
            
            <Button
              onClick={handleAddProduct}
              className="gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-yellow-700 transition-all duration-300"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-6">
        <StatsCards />
      </div>

      {/* Products Section */}
      <div className="container mx-auto px-4 pb-8">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="mb-6">
            <FilterBar />
          </div>

          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-muted mb-4">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Your inventory is empty. Start by adding your first product.
              </p>
              <Button onClick={handleAddProduct} variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Your First Product
              </Button>
            </div>
          ) : (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid' 
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                : "grid-cols-1"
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
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteClick}
                    showActions={true}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        product={editingProduct}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
      />

      <DeleteConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => { setIsDeleteDialogOpen(false); setDeletingProduct(null); }}
        onConfirm={handleConfirmDelete}
        product={deletingProduct}
      />
    </div>
  );
}

export default GodownPage;