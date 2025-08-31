import { useMemo } from 'react';
import { Product, Pharmacy } from '../lib/types';
import { searchMatch } from '../utils/searchUtils';
import { calculateDistance } from '../utils/locationUtils';

interface FilterOptions {
  searchTerm: string;
  selectedType: string;
  selectedLaboratory: string;
  sortByLocation: boolean;
}

interface UserContext {
  isAuthenticated: boolean;
  userType: 'user' | 'pharmacy' | 'grossiste' | 'labo';
  pharmacy?: any;
}

interface LocationContext {
  latitude: number | null;
  longitude: number | null;
}

/**
 * Optimized filtering hook that memoizes expensive operations
 */
export const useOptimizedFilters = (
  products: Product[],
  pharmacies: Pharmacy[],
  filters: FilterOptions,
  userContext: UserContext,
  selectedPharmacy: Pharmacy | null,
  userLocation: LocationContext
) => {
  
  // Memoize filtered products with proper dependencies
  const filteredProducts = useMemo(() => {
    if (!products.length) return [];
    
    const filtered = products.filter(product => {
      // Pharmacy access control
      let pharmacyMatch = true;
      if (userContext.isAuthenticated && !selectedPharmacy && userContext.userType !== 'grossiste' && userContext.userType !== 'labo') {
        pharmacyMatch = product.pharmacyId === userContext.pharmacy?.id;
      } else if (userContext.userType === 'labo') {
        pharmacyMatch = product.laboratory === userContext.pharmacy?.laboratoryName;
      } else if (selectedPharmacy) {
        pharmacyMatch = product.pharmacyId === selectedPharmacy.id;
      }
      
      // Search filter
      const matchesSearch = filters.searchTerm === '' || searchMatch(
        filters.searchTerm,
        product.name,
        product.description
      );
      
      // Type filter
      const matchesType = filters.selectedType === 'Tous' || product.type === filters.selectedType;
      
      // Laboratory filter
      const matchesLaboratory = filters.selectedLaboratory === 'Tous' || 
        !filters.selectedLaboratory || 
        product.laboratory === filters.selectedLaboratory;
      
      return pharmacyMatch && matchesSearch && matchesType && matchesLaboratory;
    });

    // Location-based sorting (expensive operation)
    if (filters.sortByLocation && userLocation.latitude && userLocation.longitude && pharmacies.length > 0) {
      return filtered.sort((a, b) => {
        const pharmacyA = pharmacies.find(p => p.id === a.pharmacyId);
        const pharmacyB = pharmacies.find(p => p.id === b.pharmacyId);
        
        let distanceA = Infinity;
        let distanceB = Infinity;
        
        if (pharmacyA?.latitude && pharmacyA?.longitude) {
          distanceA = calculateDistance(
            { latitude: userLocation.latitude!, longitude: userLocation.longitude! },
            { latitude: pharmacyA.latitude, longitude: pharmacyA.longitude }
          );
          console.log(`Distance to ${pharmacyA.name}: ${distanceA.toFixed(2)}km`);
        } else {
          console.log(`No coordinates for pharmacy ${pharmacyA?.name}`);
        }
        
        if (pharmacyB?.latitude && pharmacyB?.longitude) {
          distanceB = calculateDistance(
            { latitude: userLocation.latitude!, longitude: userLocation.longitude! },
            { latitude: pharmacyB.latitude, longitude: pharmacyB.longitude }
          );
          console.log(`Distance to ${pharmacyB.name}: ${distanceB.toFixed(2)}km`);
        } else {
          console.log(`No coordinates for pharmacy ${pharmacyB?.name}`);
        }
        
        return distanceA - distanceB;
      });
    }
    
    return filtered;
  }, [
    products,
    filters.searchTerm,
    filters.selectedType,
    filters.selectedLaboratory,
    filters.sortByLocation,
    userContext.isAuthenticated,
    userContext.userType,
    userContext.pharmacy?.id,
    userContext.pharmacy?.laboratoryName,
    selectedPharmacy?.id,
    userLocation.latitude,
    userLocation.longitude,
    pharmacies
  ]);

  // Memoize filtered pharmacies
  const filteredPharmacies = useMemo(() => {
    if (!pharmacies.length) return [];
    
    const filtered = pharmacies.filter(pharmacy => {
      const matchesSearch = filters.searchTerm === '' || searchMatch(
        filters.searchTerm,
        pharmacy.name,
        pharmacy.address
      );
      return matchesSearch;
    });
    
    // Location-based sorting
    if (filters.sortByLocation && userLocation.latitude && userLocation.longitude) {
      return filtered.sort((a, b) => {
        const distanceA = a.distance !== undefined ? a.distance : Infinity;
        const distanceB = b.distance !== undefined ? b.distance : Infinity;
        return distanceA - distanceB;
      });
    }
    
    return filtered;
  }, [
    pharmacies,
    filters.searchTerm,
    filters.sortByLocation,
    userLocation.latitude,
    userLocation.longitude
  ]);

  return {
    filteredProducts,
    filteredPharmacies
  };
};