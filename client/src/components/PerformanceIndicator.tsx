import React from 'react';
import { Loader2 } from 'lucide-react';

interface PerformanceIndicatorProps {
  loadingProducts?: boolean;
  loadingPharmacies?: boolean;
  loadingMore?: boolean;
  resultsCount?: number;
  type?: 'products' | 'pharmacies';
}

const PerformanceIndicator: React.FC<PerformanceIndicatorProps> = ({
  loadingProducts = false,
  loadingPharmacies = false,
  loadingMore = false,
  resultsCount = 0,
  type = 'products'
}) => {
  const isLoading = loadingProducts || loadingPharmacies || loadingMore;
  
  if (!isLoading && resultsCount === 0) return null;

  return (
    <div className="flex items-center justify-center py-2 text-sm text-gray-500">
      {isLoading && (
        <div className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>
            {loadingMore 
              ? 'Chargement de plus de résultats...' 
              : `Chargement des ${type === 'products' ? 'produits' : 'pharmacies'}...`
            }
          </span>
        </div>
      )}
      {!isLoading && resultsCount > 0 && (
        <div className="text-center">
          <span className="text-green-600 font-medium">
            {resultsCount} résultat{resultsCount !== 1 ? 's' : ''} chargé{resultsCount !== 1 ? 's' : ''}
          </span>
        </div>
      )}
    </div>
  );
};

export default PerformanceIndicator;