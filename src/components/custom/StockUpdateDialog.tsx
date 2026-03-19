import { useState, useEffect } from 'react';
import { Package, Ruler } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Product, ProductFormData, SizeVariation } from '@/types/product';

interface StockUpdateDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: ProductFormData) => void;
  product: Product | null;
}

export function StockUpdateDialog({
  isOpen,
  onClose,
  onSubmit,
  product,
}: StockUpdateDialogProps) {
  const [variations, setVariations] = useState<SizeVariation[]>([]);

  useEffect(() => {
    if (product) {
      setVariations(JSON.parse(JSON.stringify(product.variations)));
    }
  }, [product]);

  const handleQuantityChange = (index: number, value: string) => {
    const newVariations = [...variations];
    const qty = value === '' ? 0 : parseInt(value, 10);
    
    newVariations[index] = {
      ...newVariations[index],
      quantity: qty,
      inStock: qty > 0,
    };
    
    setVariations(newVariations);
  };

  const handleSave = () => {
    if (!product) return;

    const updatedFormData: ProductFormData = {
      name: product.name,
      description: product.description || '',
      category: product.category,
      price: product.price.toString(),
      imageUrl: product.imageUrl || '',
      variations: variations,
    };

    onSubmit(updatedFormData);
  };

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-amber-500" />
            Update Quantity: {product.name}
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 space-y-4">
          <p className="text-sm text-muted-foreground">
            Enter the exact number of items currently in stock.
          </p>

          <div className="space-y-3 bg-muted/50 p-4 rounded-lg">
            {variations.length === 0 ? (
              <p className="text-sm text-center text-muted-foreground">
                No size variations exist for this product.
              </p>
            ) : (
              variations.map((v, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-2 p-3 bg-background border rounded-md shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">Size {v.size}</span>
                      <span className="text-xs text-muted-foreground">
                        ₹{v.price.toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Label
                        htmlFor={`qty-${index}`}
                        className={`text-xs font-semibold ${
                          v.inStock ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {v.inStock ? 'In Stock' : 'Out'}
                      </Label>
                      <Input
                        id={`qty-${index}`}
                        type="number"
                        min="0"
                        className="w-20 h-8 text-right font-medium"
                        value={v.quantity === undefined ? (v.inStock ? 1 : 0) : v.quantity}
                        onChange={(e) => handleQuantityChange(index, e.target.value)}
                      />
                    </div>
                  </div>
                  
                  {/* CRASH FIX: Added ?. and || 0 to safely handle old data without dimensions */}
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 w-fit px-2 py-1 rounded">
                    <Ruler className="h-3 w-3" />
                    {v.dimensions?.length || 0} × {v.dimensions?.width || 0} × {v.dimensions?.height || 0} cm
                    {v.dimensions?.radius ? ` (R: ${v.dimensions.radius})` : ''}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-amber-500 text-white hover:bg-amber-600"
          >
            Save Quantities
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}