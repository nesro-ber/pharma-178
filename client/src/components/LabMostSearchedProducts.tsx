import React, { useState, useEffect } from 'react';
import { TrendingUp, Eye, Clock } from 'lucide-react';
import { analyticsService, ProductAnalytics } from '../services/analyticsService';
import { Product } from '../lib/types';

interface LabMostSearchedProductsProps {
  laboratoryName: string;
  allProducts: Product[];
}

const LabMostSearchedProducts: React.FC<LabMostSearchedProductsProps> = ({ 
  laboratoryName, 
  allProducts 
}) => {
  const [mostSearchedProducts, setMostSearchedProducts] = useState<ProductAnalytics[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMostSearchedProducts();
  }, [laboratoryName]);

  const loadMostSearchedProducts = async () => {
    setLoading(true);
    try {
      // Get all analytics data
      const analytics = await analyticsService.getMostSearchedProducts(50);
      
      // Filter to only include products from this laboratory
      const labProducts = allProducts.filter(product => 
        product.laboratory === laboratoryName
      );
      
      // Filter analytics to only include lab products
      const labAnalytics = analytics.filter(analytic => 
        labProducts.some(product => product.id === analytic.productId)
      ).slice(0, 10); // Get top 10 for the laboratory
      
      setMostSearchedProducts(labAnalytics);
    } catch (error) {
      console.error('Error loading most searched products:', error);
      setMostSearchedProducts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-green-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800">
            Produits les plus recherchés - {laboratoryName}
          </h3>
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mostSearchedProducts.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-green-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800">
            Produits les plus recherchés - {laboratoryName}
          </h3>
        </div>
        <div className="text-center py-8">
          <Eye className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">Aucune donnée d'analyse disponible pour vos produits</p>
          <p className="text-sm text-gray-500 mt-1">
            Les statistiques apparaîtront quand les utilisateurs consulteront vos produits
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-green-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="h-6 w-6 text-green-600" />
        <h3 className="text-lg font-semibold text-gray-800">
          Produits les plus recherchés - {laboratoryName}
        </h3>
      </div>
      
      <div className="space-y-4">
        {mostSearchedProducts.map((analytics, index) => {
          const product = allProducts.find(p => p.id === analytics.productId);
          return (
            <div 
              key={analytics.productId} 
              className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100"
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                <div className="flex items-center justify-center w-8 h-8 bg-green-100 text-green-600 rounded-full font-bold text-sm">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-medium text-gray-800 truncate">
                    {analytics.productName}
                  </h4>
                  {product && (
                    <p className="text-sm text-gray-600 truncate">
                      {product.type} • {product.price.toFixed(2)} DA
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span className="font-medium">{analytics.clickCount}</span>
                  <span>vues</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-sm text-blue-800">
          <strong>Info:</strong> Ces statistiques montrent combien de fois les utilisateurs ont consulté 
          vos produits. Cela vous aide à comprendre quels produits {laboratoryName} sont les plus demandés.
        </p>
      </div>
    </div>
  );
};

export default LabMostSearchedProducts;