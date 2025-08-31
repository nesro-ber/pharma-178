// Re-export types from shared schema for client use
import type { Product as ServerProduct, Pharmacy as ServerPharmacy, InsertProduct, InsertPharmacy } from "@shared/schema";

// Client-side Product type (matches old interface)
export interface Product {
  id: string;
  name: string;
  description: string;
  type: 'Pharmaceutique' | 'Parapharma' | 'Cosmétique';
  pharmacyLocation: string;
  pharmacyComment: string;
  price: number;
  inStock: boolean;
  prescribedBy?: string;
  laboratory?: 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre';

  pharmacyId: string; // Client uses string IDs
  imageUrl?: string;
  phoneNumber?: string;
  googleMapsUrl?: string;
}

// Client-side Pharmacy type (matches old interface)
export interface Pharmacy {
  id: string;
  name: string;
  email: string;
  address: string;
  phoneNumber: string;
  googleMapsUrl: string;
  accountType?: 'pharmacy' | 'grossiste' | 'labo';
  laboratoryName?: 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre';
  latitude?: number;
  longitude?: number;
  distance?: number; // Distance from user in km
}

export interface FilterState {
  searchTerm: string;
  selectedType: string;
  selectedLaboratory: string;
  searchMode: 'medicament' | 'pharmacie';
  sortByLocation: boolean;
}

export interface LocationState {
  latitude: number | null;
  longitude: number | null;
  permission: 'granted' | 'denied' | 'prompt' | 'unknown';
}

export interface AuthState {
  isAuthenticated: boolean;
  pharmacy: Pharmacy | null;
  userType?: 'user' | 'grossiste' | 'labo';
}

// Type conversion helpers
export function serverProductToClient(serverProduct: ServerProduct): Product {
  return {
    id: serverProduct.id.toString(),
    name: serverProduct.name,
    description: serverProduct.description,
    type: serverProduct.type as 'Pharmaceutique' | 'Parapharma' | 'Cosmétique',
    pharmacyLocation: serverProduct.pharmacyLocation,
    pharmacyComment: serverProduct.pharmacyComment,
    price: serverProduct.price,
    inStock: serverProduct.inStock,
    prescribedBy: serverProduct.prescribedBy || undefined,

    pharmacyId: serverProduct.pharmacyId.toString(),
    imageUrl: serverProduct.imageUrl || undefined,
    phoneNumber: serverProduct.phoneNumber || undefined,
    googleMapsUrl: serverProduct.googleMapsUrl || undefined,
  };
}

export function serverPharmacyToClient(serverPharmacy: ServerPharmacy): Pharmacy {
  return {
    id: serverPharmacy.id.toString(),
    name: serverPharmacy.name,
    email: serverPharmacy.email,
    address: serverPharmacy.address,
    phoneNumber: serverPharmacy.phoneNumber,
    googleMapsUrl: serverPharmacy.googleMapsUrl,
  };
}