import { useState, useCallback, useMemo } from 'react';
import type { Product, ProductFormData, ProductFilters } from '@/types/product';
import { SAMPLE_PRODUCTS } from '@/types/product';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook for managing products with CRUD operations
 * Uses localStorage for persistence
 */
export function useProducts() {
  const [products, setProducts] = useLocalStorage<Product[]>('trophy-shop-products', SAMPLE_PRODUCTS);
  const [filters, setFilters] = useState<ProductFilters>({
    category: 'All',
    searchQuery: '',
    minPrice: null,
    maxPrice: null,
    sortBy: 'name',
    sortOrder: 'asc',
  });

  // Create new product
  const createProduct = useCallback((data: ProductFormData) => {
    const newProduct: Product = {
      id: crypto.randomUUID(), 
      name: data.name,
      description: data.description,
      category: data.category,
      price: parseFloat(data.price) || 0,
      variations: data.variations, // Variations now carry the dimensions
      imageUrl: data.imageUrl,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  }, [setProducts]);

  // Update existing product
  const updateProduct = useCallback((id: string, data: ProductFormData): Product | null => {
    let updatedProduct: Product | null = null;

    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          updatedProduct = {
            ...p,
            name: data.name,
            description: data.description,
            category: data.category,
            price: parseFloat(data.price) || 0,
            variations: data.variations, // Variations now carry the dimensions
            imageUrl: data.imageUrl,
            updatedAt: Date.now(),
          };
          return updatedProduct;
        }
        return p;
      })
    );

    return updatedProduct;
  }, [setProducts]);

  // Delete product
  const deleteProduct = useCallback((id: string): boolean => {
    const productExists = products.some((p) => p.id === id);
    if (!productExists) return false;

    setProducts((prev) => prev.filter((product) => product.id !== id));
    return true;
  }, [products, setProducts]);

  // Get single product by ID
  const getProduct = useCallback((id: string): Product | undefined => {
    return products.find((product) => product.id === id);
  }, [products]);

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters({
      category: 'All',
      searchQuery: '',
      minPrice: null,
      maxPrice: null,
      sortBy: 'name',
      sortOrder: 'asc',
    });
  }, []);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (filters.category !== 'All') {
      result = result.filter((p) => p.category === filters.category);
    }

    // Filter by search query
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query)) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Filter by price range
    if (filters.minPrice !== null) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== null) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }

    // Sort
    result.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'date':
          comparison = a.createdAt - b.createdAt;
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
      }
      return filters.sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [products, filters]);

  // Statistics
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + p.price, 0);
    const categories = new Set(products.map((p) => p.category)).size;
    const inStockProducts = products.filter((p) => 
      p.variations.some((v) => v.inStock)
    ).length;

    return {
      totalProducts,
      totalValue,
      categories,
      inStockProducts,
    };
  }, [products]);

  return {
    products,
    filteredProducts,
    filters,
    stats,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    updateFilters,
    resetFilters,
  };
}

export default useProducts;