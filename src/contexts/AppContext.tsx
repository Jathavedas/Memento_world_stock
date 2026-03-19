import { createContext, useContext, type ReactNode } from 'react';
import type { Product, ProductFormData, ProductFilters, ViewMode, ThemeMode } from '@/types/product';
import { useProducts } from '@/hooks/useProducts';
import { useTheme } from '@/hooks/useTheme';
import { useLocalStorage } from '@/hooks/useLocalStorage';

// Context State Interface
interface AppContextState {
  // Products
  products: Product[];
  filteredProducts: Product[];
  filters: ProductFilters;
  stats: {
    totalProducts: number;
    totalValue: number;
    categories: number;
    inStockProducts: number;
  };
  createProduct: (formData: ProductFormData) => Product;
  updateProduct: (id: string, formData: ProductFormData) => Product | null;
  deleteProduct: (id: string) => boolean;
  getProduct: (id: string) => Product | undefined;
  updateFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  
  // Theme
  theme: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  
  // View Mode
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  // Current Page
  currentPage: 'shop' | 'godown';
  setCurrentPage: (page: 'shop' | 'godown') => void;
}

// Create Context
const AppContext = createContext<AppContextState | undefined>(undefined);

// Provider Props
interface AppProviderProps {
  children: ReactNode;
}

// Provider Component
export function AppProvider({ children }: AppProviderProps) {
  // Products hook (This is where the updated dimensions logic lives)
  const {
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
  } = useProducts();

  // Theme hook
  const { theme, isDark, toggleTheme, setThemeMode } = useTheme();

  // View mode (grid/list)
  const [viewMode, setViewMode] = useLocalStorage<ViewMode>('trophy-shop-view-mode', 'grid');

  // Current page
  const [currentPage, setCurrentPage] = useLocalStorage<'shop' | 'godown'>('trophy-shop-page', 'shop');

  const value: AppContextState = {
    // Products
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
    
    // Theme
    theme,
    isDark,
    toggleTheme,
    setThemeMode,
    
    // View Mode
    viewMode,
    setViewMode,
    
    // Current Page
    currentPage,
    setCurrentPage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook to use the context
export function useAppContext(): AppContextState {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export default AppContext;