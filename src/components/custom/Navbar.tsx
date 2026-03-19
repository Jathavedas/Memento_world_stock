import { Trophy, Store, Package, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { currentPage, setCurrentPage, isDark, toggleTheme } = useAppContext();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 shadow-lg shadow-amber-500/20">
              <Trophy className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold leading-tight">
                <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent dark:from-amber-400 dark:to-yellow-400">
                  Memento World
                </span>
              </h1>
              <p className="text-xs text-muted-foreground">Management System</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant={currentPage === 'shop' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentPage('shop')}
              className={cn(
                'gap-2 transition-all duration-300',
                currentPage === 'shop' && 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-yellow-700'
              )}
            >
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">Shop</span>
            </Button>
            
            <Button
              variant={currentPage === 'godown' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setCurrentPage('godown')}
              className={cn(
                'gap-2 transition-all duration-300',
                currentPage === 'godown' && 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg shadow-amber-500/25 hover:from-amber-600 hover:to-yellow-700'
              )}
            >
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Godown</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="ml-2 h-9 w-9 rounded-full transition-all duration-300 hover:bg-muted"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-yellow-500" />
              ) : (
                <Moon className="h-4 w-4 text-slate-600" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
