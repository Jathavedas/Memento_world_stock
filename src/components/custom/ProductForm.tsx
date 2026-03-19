import { useState, useCallback, useEffect } from 'react';
import { Plus, Trash2, Image as ImageIcon, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import type { Product, ProductFormData, ProductCategory, SizeVariation, ProductDimensions } from '@/types/product';
import { CATEGORY_OPTIONS, SIZE_OPTIONS } from '@/types/product';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: ProductFormData) => void;
  product?: Product | null;
  title?: string;
}

const INITIAL_FORM_DATA: ProductFormData = {
  name: '',
  description: '',
  category: 'Trophies',
  price: '',
  variations: [],
  imageUrl: '',
};

export function ProductForm({ 
  isOpen, 
  onClose, 
  onSubmit, 
  product = null,
  title = 'Add Product'
}: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);

  // Initialize form when editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || '',
        category: product.category,
        price: product.price.toString(),
        variations: product.variations,
        imageUrl: product.imageUrl || '',
      });
      setImagePreview(product.imageUrl || '');
    } else {
      setFormData(INITIAL_FORM_DATA);
      setImagePreview('');
    }
    setErrors({});
  }, [product, isOpen]);

  // Handle input change
  const handleChange = useCallback((field: keyof ProductFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }, [errors]);

  // Handle image URL change with preview
  const handleImageUrlChange = useCallback((url: string) => {
    handleChange('imageUrl', url);
    setImagePreview(url);
  }, [handleChange]);

  // Cloudinary Upload Handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const CLOUD_NAME = 'duoujc4rj'; 
    const UPLOAD_PRESET = 'memento_uploads';

    setIsUploading(true);
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', UPLOAD_PRESET);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: uploadData,
        }
      );

      if (!response.ok) throw new Error('Upload failed');

      const data = await response.json();
      handleImageUrlChange(data.secure_url); 
      toast.success('Image uploaded successfully!');
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image.');
    } finally {
      setIsUploading(false);
    }
  };

  // Add variation
  const addVariation = useCallback(() => {
    const newVariation: SizeVariation = {
      size: 'M',
      price: parseFloat(formData.price) || 0,
      inStock: true,
      quantity: 0, // Initial quantity set to 0
      dimensions: { length: 0, width: 0, height: 0 }
    };
    setFormData((prev) => ({
      ...prev,
      variations: [...prev.variations, newVariation],
    }));
  }, [formData.price]);

  // Update variation (handles size, price, quantity, and inStock)
  const updateVariation = useCallback((index: number, field: keyof SizeVariation, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      variations: prev.variations.map((v, i) =>
        i === index
          ? { ...v, [field]: field === 'inStock' ? value : field === 'size' ? value : parseFloat(value as string) || 0 }
          : v
      ),
    }));
  }, []);

  // Update variation dimensions
  const updateVariationDimension = useCallback((index: number, dimField: keyof ProductDimensions, value: string) => {
    setFormData((prev) => {
      const newVariations = [...prev.variations];
      newVariations[index] = {
        ...newVariations[index],
        dimensions: {
          ...newVariations[index].dimensions,
          [dimField]: value === '' ? 0 : parseFloat(value)
        }
      };
      return { ...prev, variations: newVariations };
    });
  }, []);

  const removeVariation = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      variations: prev.variations.filter((_, i) => i !== index),
    }));
  }, []);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = useCallback(() => {
    if (validateForm()) {
      onSubmit(formData);
      onClose();
    }
  }, [formData, onSubmit, onClose]);

  const handleClose = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setImagePreview('');
    setErrors({});
    setIsUploading(false);
    onClose();
  }, [onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {product ? 'Edit Product' : title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Image Section */}
          <div className="space-y-2">
            <Label>Product Image</Label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative h-32 w-32 flex-shrink-0 overflow-hidden rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center text-muted-foreground">
                    <ImageIcon className="h-8 w-8 mb-1" />
                    <span className="text-xs">No image</span>
                  </div>
                )}
              </div>
              <div className="flex-1 space-y-4">
                <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} className="cursor-pointer" />
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1 bg-border"></div>
                  <span className="text-xs text-muted-foreground">OR</span>
                  <div className="h-px flex-1 bg-border"></div>
                </div>
                <Input placeholder="Paste Image URL" value={formData.imageUrl} onChange={(e) => handleImageUrlChange(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input id="name" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} className={cn(errors.name && 'border-destructive')} />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(v) => handleChange('category', v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((cat) => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Base Price *</Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="price" type="number" value={formData.price} onChange={(e) => handleChange('price', e.target.value)} className={cn('pl-9', errors.price && 'border-destructive')} />
              </div>
            </div>
          </div>

          {/* Size Variations, Dimensions & Quantity Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-bold">Size Variations, Dimensions & Stock</Label>
              <Button type="button" variant="outline" size="sm" onClick={addVariation} className="gap-1 border-amber-200 hover:bg-amber-50">
                <Plus className="h-3.5 w-3.5" /> Add Size
              </Button>
            </div>

            {formData.variations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6 border-2 border-dashed rounded-lg">
                No variations added yet. Click "Add Size" to begin.
              </p>
            ) : (
              <div className="space-y-4">
                {formData.variations.map((variation, index) => (
                  <div key={index} className="flex flex-col gap-3 p-4 bg-muted/30 border rounded-xl relative group transition-all hover:border-amber-200">
                    {/* Row 1: Size, Price, and Quantity */}
                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-3 space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground">Size</Label>
                        <Select value={variation.size} onValueChange={(value) => updateVariation(index, 'size', value)}>
                          <SelectTrigger className="h-9"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {SIZE_OPTIONS.map((size) => <SelectItem key={size} value={size}>{size}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="col-span-4 space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground">Price</Label>
                        <div className="relative">
                          <IndianRupee className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                          <Input type="number" className="pl-7 h-9" value={variation.price} onChange={(e) => updateVariation(index, 'price', e.target.value)} />
                        </div>
                      </div>

                      <div className="col-span-3 space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground">Qty</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          className="h-9"
                          value={variation.quantity}
                          onChange={(e) => {
                            const val = e.target.value;
                            const num = val === '' ? 0 : parseInt(val);
                            updateVariation(index, 'quantity', num.toString());
                            updateVariation(index, 'inStock', (num > 0));
                          }}
                        />
                      </div>

                      <div className="col-span-2 flex items-end justify-center pb-1">
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeVariation(index)} className="h-8 w-8 text-destructive hover:bg-destructive/10">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Row 2: Dimensions */}
                    <div className="grid grid-cols-4 gap-3 pt-2 border-t border-dashed">
                      <div className="space-y-1">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">Length</span>
                        <Input type="number" className="h-8 text-xs bg-background" value={variation.dimensions?.length || ''} onChange={(e) => updateVariationDimension(index, 'length', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">Width</span>
                        <Input type="number" className="h-8 text-xs bg-background" value={variation.dimensions?.width || ''} onChange={(e) => updateVariationDimension(index, 'width', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">Height</span>
                        <Input type="number" className="h-8 text-xs bg-background" value={variation.dimensions?.height || ''} onChange={(e) => updateVariationDimension(index, 'height', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-muted-foreground uppercase font-bold">Radius</span>
                        <Input type="number" className="h-8 text-xs bg-background" value={variation.dimensions?.radius || ''} onChange={(e) => updateVariationDimension(index, 'radius', e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white hover:from-amber-600 hover:to-yellow-700">
            {product ? 'Update Product' : 'Add Product'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ProductForm;