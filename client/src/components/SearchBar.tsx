import React from 'react';
import { Search, Pill, Building2 } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  searchMode: 'medicament' | 'pharmacie';
  onSearchModeChange: (mode: 'medicament' | 'pharmacie') => void;
  hidePharmacySearch?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
  searchTerm, 
  onSearchChange, 
  searchMode, 
  onSearchModeChange,
  hidePharmacySearch = false
}) => {
  return (
    <div className="max-w-2xl mx-auto mb-8 space-y-4">
      {/* Search Mode Toggle - Only show if pharmacy search is not hidden */}
      {!hidePharmacySearch && (
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-1 border border-green-200 shadow-sm">
            <button
              onClick={() => onSearchModeChange('medicament')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                searchMode === 'medicament'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md'
                  : 'text-green-600 hover:bg-green-50'
              }`}
            >
              <Pill className="h-4 w-4" />
              Médicament
            </button>
            <button
              onClick={() => onSearchModeChange('pharmacie')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                searchMode === 'pharmacie'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Building2 className="h-4 w-4" />
              Pharmacie
            </button>
          </div>
        </div>
      )}
      
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-green-400" />
        </div>
        <input
          type="text"
          placeholder={
            hidePharmacySearch 
              ? "Rechercher dans vos produits..." 
              : searchMode === 'medicament' 
              ? "Rechercher des médicaments..." 
              : "Rechercher des pharmacies..."
          }
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md bg-white/80 backdrop-blur-sm"
        />
      </div>
    </div>
  );
};

export default SearchBar;