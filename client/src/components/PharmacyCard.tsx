import React from 'react';
import { Building2, MapPin, Phone, ExternalLink, Package, Navigation } from 'lucide-react';
import { Pharmacy } from '../lib/types';
import { formatDistance } from '../utils/locationUtils';

interface PharmacyCardProps {
  pharmacy: Pharmacy;
  productCount: number;
  onClick: () => void;
}

const PharmacyCard: React.FC<PharmacyCardProps> = ({ pharmacy, productCount, onClick }) => {
  return (
    <div 
      className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-blue-200 overflow-hidden cursor-pointer group w-full"
      onClick={onClick}
    >
      {/* Pharmacy Header */}
      <div className="relative bg-gradient-to-r from-blue-50 to-green-50 p-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-3 rounded-xl">
            <Building2 className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-blue-800 group-hover:text-blue-900 transition-colors">
              {pharmacy.name}
            </h3>
            <div className="flex items-center gap-3 text-sm text-blue-600">
              <div className="flex items-center gap-1">
                <Package className="h-4 w-4" />
                <span>{productCount} produit{productCount !== 1 ? 's' : ''}</span>
              </div>
              {pharmacy.distance !== undefined && (
                <div className="flex items-center gap-1 text-green-600">
                  <Navigation className="h-3 w-3" />
                  <span className="text-xs font-medium">{formatDistance(pharmacy.distance)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pharmacy Info */}
      <div className="p-4 space-y-3">
        {/* Address */}
        <div className="flex items-start gap-3">
          <MapPin className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-gray-600 line-clamp-2">{pharmacy.address}</p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-blue-500 flex-shrink-0" />
          <a 
            href={`tel:${pharmacy.phoneNumber}`}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            onClick={(e) => e.stopPropagation()}
          >
            {pharmacy.phoneNumber}
          </a>
        </div>

        {/* Google Maps */}
        {pharmacy.googleMapsUrl && (
          <div className="flex items-center gap-3">
            <ExternalLink className="h-4 w-4 text-blue-500 flex-shrink-0" />
            <a 
              href={pharmacy.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              onClick={(e) => e.stopPropagation()}
            >
              Voir sur Google Maps
            </a>
          </div>
        )}

        {/* Action */}
        <div className="pt-2 border-t border-gray-100">
          <div className="text-xs text-gray-500 group-hover:text-blue-600 transition-colors text-center">
            Voir les produits
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacyCard;