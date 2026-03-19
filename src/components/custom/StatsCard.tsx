import React from 'react';
import { Package, IndianRupee, Layers, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  color: string;
  delay?: number;
}

function StatItem({ icon, label, value, subValue, color, delay = 0 }: StatItemProps) {
  return (
    <Card 
      className={cn(
        "relative overflow-hidden transition-all duration-500 hover:shadow-lg hover:-translate-y-1",
        "animate-in fade-in slide-in-from-bottom-4 fill-mode-backwards"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={cn("absolute left-0 top-0 h-full w-1", color)} />
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-bold">{value}</p>
            {subValue && (
              <p className="mt-0.5 text-xs text-muted-foreground">{subValue}</p>
            )}
          </div>
          <div className={cn("rounded-lg p-2.5", color.replace('bg-', 'bg-opacity-20 bg-'))}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsCards() {
  const { stats } = useAppContext();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatItem
        icon={<Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
        label="Total Products"
        value={stats.totalProducts}
        subValue="In inventory"
        color="bg-blue-500"
        delay={0}
      />
      <StatItem
        icon={<IndianRupee className="h-5 w-5 text-green-600 dark:text-green-400" />}
        label="Inventory Value"
        value={formatCurrency(stats.totalValue)}
        subValue="Base price total"
        color="bg-green-500"
        delay={100}
      />
      <StatItem
        icon={<Layers className="h-5 w-5 text-purple-600 dark:text-purple-400" />}
        label="Categories"
        value={stats.categories}
        subValue="Product types"
        color="bg-purple-500"
        delay={200}
      />
      <StatItem
        icon={<CheckCircle2 className="h-5 w-5 text-amber-600 dark:text-amber-400" />}
        label="In Stock"
        value={stats.inStockProducts}
        subValue={`${stats.totalProducts > 0 ? Math.round((stats.inStockProducts / stats.totalProducts) * 100) : 0}% availability`}
        color="bg-amber-500"
        delay={300}
      />
    </div>
  );
}

export default StatsCards;
