import { Search, X, ArrowUpDown, Grid3X3, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/contexts/AppContext';
import type { ProductCategory } from '@/types/product';
import { CATEGORY_OPTIONS } from '@/types/product';

export function FilterBar() {
  const {
    filters,
    updateFilters,
    resetFilters,
    viewMode,
    setViewMode,
    filteredProducts,
    products,
  } = useAppContext();

  const hasActiveFilters = 
    filters.category !== 'All' || 
    filters.searchQuery || 
    filters.minPrice !== null || 
    filters.maxPrice !== null;

  return (
    <div className="space-y-4">
      {/* Main Filter Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={filters.searchQuery}
            onChange={(e) => updateFilters({ searchQuery: e.target.value })}
            className="pl-9"
          />
          {filters.searchQuery && (
            <button
              onClick={() => updateFilters({ searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <Select
          value={filters.category}
          onValueChange={(value) => updateFilters({ category: value as ProductCategory | 'All' })}
        >
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            {CATEGORY_OPTIONS.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onValueChange={(value) => {
            const [sortBy, sortOrder] = value.split('-') as [typeof filters.sortBy, typeof filters.sortOrder];
            updateFilters({ sortBy, sortOrder });
          }}
        >
          <SelectTrigger className="w-full sm:w-44">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name-asc">Name (A-Z)</SelectItem>
            <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            <SelectItem value="price-asc">Price (Low-High)</SelectItem>
            <SelectItem value="price-desc">Price (High-Low)</SelectItem>
            <SelectItem value="date-asc">Date (Oldest)</SelectItem>
            <SelectItem value="date-desc">Date (Newest)</SelectItem>
            <SelectItem value="category-asc">Category (A-Z)</SelectItem>
          </SelectContent>
        </Select>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-1 rounded-lg border bg-background p-1">
          <Button
            variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('grid')}
            className="h-8 w-8"
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'secondary' : 'ghost'}
            size="icon"
            onClick={() => setViewMode('list')}
            className="h-8 w-8"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Active Filters & Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {hasActiveFilters && (
            <>
              <span className="text-sm text-muted-foreground">Filters:</span>
              {filters.category !== 'All' && (
                <Badge variant="secondary" className="gap-1">
                  {filters.category}
                  <button onClick={() => updateFilters({ category: 'All' })}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {filters.searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Search: &quot;{filters.searchQuery}&quot;
                  <button onClick={() => updateFilters({ searchQuery: '' })}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="h-6 px-2 text-xs text-destructive hover:text-destructive"
              >
                Clear all
              </Button>
            </>
          )}
        </div>
        
        <span className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{filteredProducts.length}</span> of{' '}
          <span className="font-medium text-foreground">{products.length}</span> products
        </span>
      </div>
    </div>
  );
}

export default FilterBar;
