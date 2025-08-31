import React from 'react';
import { Filter, MapPin, Loader2 } from 'lucide-react';

interface FilterBarProps {
  selectedType: string;
  selectedLaboratory: string;
  sortByLocation?: boolean;
  locationPermission?: 'granted' | 'denied' | 'prompt' | 'unknown';
  loadingLocation?: boolean;
  onTypeChange: (type: string) => void;
  onLaboratoryChange: (laboratory: string) => void;
  onLocationSortToggle?: () => void;
  onRequestLocation?: () => void;

  userAccountType?: 'pharmacy' | 'grossiste' | 'labo' | 'guest';
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  selectedType, 
  selectedLaboratory,
  sortByLocation = false,
  locationPermission = 'unknown',
  loadingLocation = false,
  onTypeChange, 
  onLaboratoryChange,
  onLocationSortToggle,
  onRequestLocation,

  userAccountType = 'guest' 
}) => {
  const types = ['Tous', 'Pharmaceutique', 'Parapharma', 'Cosmétique'];
  const laboratories = ['Tous', 'Seidal', 'Merinar', 'Biopharm', 'Sanofi', 'Pfizer', 'Novartis', 'Autre'];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Pharmaceutique':
        return 'bg-gradient-to-r from-green-100 to-green-50 text-green-800 border-green-200';
      case 'Parapharma':
        return 'bg-gradient-to-r from-blue-100 to-blue-50 text-blue-800 border-blue-200';
      case 'Cosmétique':
        return 'bg-gradient-to-r from-pink-100 to-pink-50 text-pink-800 border-pink-200';
      default:
        return 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 border-gray-200';
    }
  };

  const getLaboratoryColor = (lab: string) => {
    switch (lab) {
      case 'Seidal':
        return 'bg-gradient-to-r from-purple-100 to-purple-50 text-purple-800 border-purple-200';
      case 'Merinar':
        return 'bg-gradient-to-r from-orange-100 to-orange-50 text-orange-800 border-orange-200';
      case 'Biopharm':
        return 'bg-gradient-to-r from-teal-100 to-teal-50 text-teal-800 border-teal-200';
      case 'Sanofi':
        return 'bg-gradient-to-r from-indigo-100 to-indigo-50 text-indigo-800 border-indigo-200';
      case 'Pfizer':
        return 'bg-gradient-to-r from-cyan-100 to-cyan-50 text-cyan-800 border-cyan-200';
      case 'Novartis':
        return 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-800 border-emerald-200';
      default:
        return 'bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6 mb-8">
      {/* Type Filter */}
      <div className="flex flex-wrap justify-center gap-4">
        <div className="flex items-center gap-2 text-green-600 font-medium">
          <Filter className="h-4 w-4 text-green-500" />
          <span className="text-sm font-medium">Filtrer par type:</span>
        </div>
        {types.map((type) => (
          <button
            key={type}
            onClick={() => onTypeChange(type)}
            className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border shadow-sm hover:shadow-md ${
              selectedType === type
                ? getTypeColor(type) + ' ring-2 ring-offset-2 ring-green-400 shadow-md'
                : 'bg-white/80 backdrop-blur-sm text-gray-600 border-gray-200 hover:bg-green-50 hover:border-green-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Laboratory Filter - Show only for grossiste */}
      {userAccountType === 'grossiste' && (
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 text-purple-600 font-medium">
            <Filter className="h-4 w-4 text-purple-500" />
            <span className="text-sm font-medium">
              {userAccountType === 'grossiste' ? 'Laboratoire:' : 'Filtrer par laboratoire:'}
            </span>
          </div>
          {laboratories.map((lab) => (
            <button
              key={lab}
              onClick={() => onLaboratoryChange(lab)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border shadow-sm hover:shadow-md ${
                selectedLaboratory === lab
                  ? getLaboratoryColor(lab) + ' ring-2 ring-offset-2 ring-purple-400 shadow-md'
                  : 'bg-white/80 backdrop-blur-sm text-gray-600 border-gray-200 hover:bg-purple-50 hover:border-purple-200'
              }`}
            >
              {lab}
            </button>
          ))}
        </div>
      )}
      

    </div>
  );
};

export default FilterBar;