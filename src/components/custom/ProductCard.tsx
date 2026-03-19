import { useState } from 'react';
import { 
  Edit, 
  Trash2, 
  Ruler, 
  Package, 
  ChevronDown, 
  ChevronUp,
  Image as ImageIcon,
  IndianRupee
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Product, ViewMode } from '@/types/product';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  viewMode: ViewMode;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  showActions?: boolean;
  showDelete?: boolean;
}

export function ProductCard({ 
  product, 
  viewMode, 
  onEdit, 
  onDelete, 
  showActions = false,
  showDelete = true
}: ProductCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const hasVariations = product.variations?.length > 0;
  const inStockVariations = product.variations?.filter((v) => v.inStock) || [];
  const isInStock = inStockVariations.length > 0;

  const categoryColors: Record<string, string> = {
    Trophies: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
    Medals: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    Shields: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    Plaques: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    Certificates: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    Custom: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  // ==========================================
  // LIST VIEW
  // ==========================================
  if (viewMode === 'list') {
    return (
      <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10 dark:hover:shadow-amber-500/5">
        <div className="flex items-start gap-4 p-4">
          {/* Image */}
          <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20">
                <ImageIcon className="h-8 w-8 text-amber-400" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {product.description || 'No description'}
                </p>
              </div>
              <Badge className={cn('flex-shrink-0', categoryColors[product.category])}>
                {product.category}
              </Badge>
            </div>
            
            {/* Variations List (Shows dimensions for each) */}
            {hasVariations && (
              <div className="mt-3 grid gap-2">
                {product.variations.map((v, idx) => (
                  <div key={idx} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-muted/50 p-2 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-background font-bold shadow-sm">
                        {v.size}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Ruler className="h-3 w-3" />
                        {/* CRASH FIX: Added ?. and || 0 here */}
                        {v.dimensions?.length || 0}×{v.dimensions?.width || 0}×{v.dimensions?.height || 0} cm
                        {v.dimensions?.radius ? ` (R: ${v.dimensions.radius})` : ''}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-medium text-foreground">{formatPrice(v.price)}</span>
                      <span className={cn('font-medium w-20 text-right', v.inStock ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400')}>
                        {v.inStock ? `Qty: ${v.quantity || 0}` : 'Out of stock'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex flex-col items-center gap-2 flex-shrink-0 ml-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => onEdit(product)}
                className="h-8 w-8"
              >
                <Edit className="h-4 w-4" />
              </Button>
              {showDelete && (
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onDelete(product)}
                  className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>
    );
  }

  // ==========================================
  // GRID VIEW
  // ==========================================
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 dark:hover:shadow-amber-500/5 hover:-translate-y-1 flex flex-col h-full">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-100 dark:from-amber-900/20 dark:via-yellow-900/10 dark:to-amber-900/20">
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-200/50 dark:bg-amber-800/30">
                <ImageIcon className="h-8 w-8 text-amber-500 dark:text-amber-400" />
              </div>
              <span className="text-xs text-amber-600/70 dark:text-amber-400/70">No image</span>
            </div>
          </div>
        )}
        
        <div className="absolute left-3 top-3">
          <Badge className={cn('shadow-md', categoryColors[product.category])}>
            {product.category}
          </Badge>
        </div>

        <div className="absolute right-3 top-3">
          <Badge 
            variant={isInStock ? 'default' : 'destructive'}
            className={cn('shadow-md', isInStock && 'bg-green-500 hover:bg-green-600')}
          >
            {isInStock ? 'In Stock' : 'Out of Stock'}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-foreground line-clamp-1 mb-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3 min-h-[2.5rem]">
          {product.description || 'No description available'}
        </p>

        {/* Variations Dropdown */}
        {hasVariations && (
          <div className="mt-auto mb-3">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex w-full items-center justify-between rounded-md bg-muted px-3 py-2 text-xs font-medium transition-colors hover:bg-muted/80"
            >
              <span>Size Variations ({product.variations.length})</span>
              {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
            
            {showDetails && (
              <div className="mt-2 space-y-2 rounded-md bg-muted/50 p-2">
                {product.variations.map((variation, idx) => (
                  <div key={idx} className="flex flex-col gap-1 border-b border-border/50 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-background text-[10px] font-bold shadow-sm">
                          {variation.size}
                        </span>
                        <span className={variation.inStock ? 'text-green-600 dark:text-green-400 font-medium' : 'text-red-600 dark:text-red-400 font-medium'}>
                          {variation.inStock ? `Qty: ${variation.quantity || 0}` : 'Out of Stock'}
                        </span>
                      </span>
                      <span className="font-medium">{formatPrice(variation.price)}</span>
                    </div>
                    {/* Size specific dimensions */}
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground pl-7">
                      <Ruler className="h-3 w-3" />
                      {/* CRASH FIX: Added ?. and || 0 here */}
                      {variation.dimensions?.length || 0} × {variation.dimensions?.width || 0} × {variation.dimensions?.height || 0} cm
                      {variation.dimensions?.radius ? ` (R: ${variation.dimensions.radius})` : ''}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 pt-3 border-t mt-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(product)}
              className="flex-1 gap-1.5"
            >
              <Edit className="h-3.5 w-3.5" />
              Edit
            </Button>
            {showDelete && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(product)}
                className="flex-1 gap-1.5 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default ProductCard;