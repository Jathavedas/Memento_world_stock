/**
 * Trophy Shop Management System - Type Definitions
 */

// Product Categories
export type ProductCategory = 
  | 'Trophies' 
  | 'Medals' 
  | 'Shields' 
  | 'Plaques' 
  | 'Certificates' 
  | 'Custom';

// Product Size Variations
export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

// Product Dimensions
export interface ProductDimensions {
  length: number;  // in cm
  width: number;   // in cm
  height: number;  // in cm
  radius?: number; // in cm (for circular products)
}

// Size Variation with Price and Dimensions
export interface SizeVariation {
  size: ProductSize | string;
  price: number;
  inStock: boolean;
  quantity?: number;
  dimensions: ProductDimensions; // <--- Dimensions are now attached to the specific size
}

// Main Product Interface
export interface Product {
  id: string;
  name: string;
  description?: string;
  category: ProductCategory;
  price: number; // base price
  variations: SizeVariation[];   // Dimensions removed from root
  imageUrl?: string;
  createdAt: number;
  updatedAt: number;
}

// Product Form Data (for creating/editing)
export interface ProductFormData {
  name: string;
  description: string;
  category: ProductCategory;
  price: string;
  variations: SizeVariation[];   // Dimensions removed from root
  imageUrl: string;
}

// Filter Options
export interface ProductFilters {
  category: ProductCategory | 'All';
  searchQuery: string;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: 'name' | 'price' | 'date' | 'category';
  sortOrder: 'asc' | 'desc';
}

// View Mode
export type ViewMode = 'grid' | 'list';

// Theme Mode
export type ThemeMode = 'light' | 'dark';

// Clear out the sample products to prevent data shape crashes with old data
export const SAMPLE_PRODUCTS: Product[] = [];

// Category Options
export const CATEGORY_OPTIONS: ProductCategory[] = [
  'Trophies',
  'Medals',
  'Shields',
  'Plaques',
  'Certificates',
  'Custom',
];

// Size Options
export const SIZE_OPTIONS: ProductSize[] = ['S', 'M', 'L', 'XL', 'XXL'];