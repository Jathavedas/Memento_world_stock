import { Toaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/custom/Navbar';
import { ShopPage } from '@/pages/ShopPage';
import { GodownPage } from '@/pages/GodownPage';
import { AppProvider, useAppContext } from '@/contexts/AppContext';

/**
 * Main App Content Component
 * Renders the appropriate page based on currentPage state
 */
function AppContent() {
  const { currentPage } = useAppContext();

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />
      <main className="animate-in fade-in duration-500">
        {currentPage === 'shop' ? <ShopPage /> : <GodownPage />}
      </main>
    </div>
  );
}

/**
 * Main App Component
 * Provides global context and toast notifications
 */
function App() {
  return (
    <AppProvider>
      <AppContent />
      <Toaster 
        position="bottom-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            fontSize: '14px',
          },
        }}
      />
    </AppProvider>
  );
}

export default App;
