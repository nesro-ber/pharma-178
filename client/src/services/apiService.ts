import type { Product, Pharmacy } from '../lib/types';
import { firebaseProductService, firebasePharmacyService } from './firebaseService';
import { analyticsService } from './analyticsService';
import { DocumentSnapshot } from 'firebase/firestore';

// Pharmacy API functions - now using Firebase
export const getAllPharmacies = async (): Promise<Pharmacy[]> => {
  return await firebasePharmacyService.getAllPharmacies();
};

export const getPharmacyByEmail = async (email: string): Promise<Pharmacy | null> => {
  const pharmacies = await firebasePharmacyService.getAllPharmacies();
  return pharmacies.find(p => p.email === email) || null;
};

export const createPharmacy = async (pharmacy: Omit<Pharmacy, 'id'>): Promise<Pharmacy> => {
  const newPharmacy = await firebasePharmacyService.addPharmacy(pharmacy);
  if (!newPharmacy) {
    throw new Error('Failed to create pharmacy');
  }
  return newPharmacy;
};

// Product API functions - now using Firebase with pagination
export const getProducts = async (pharmacyId?: string, pageSize: number = 12, lastDoc?: DocumentSnapshot): Promise<{ products: Product[], hasMore: boolean, lastDoc?: DocumentSnapshot }> => {
  if (pharmacyId) {
    return await firebaseProductService.getProductsByPharmacy(pharmacyId, pageSize, lastDoc);
  }
  return await firebaseProductService.getAllProducts(pageSize, lastDoc);
};

export const getProduct = async (id: string): Promise<Product> => {
  const result = await firebaseProductService.getAllProducts(1000); // Get enough products to find the one we need
  const product = result.products.find(p => p.id === id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const addProduct = async (productData: Omit<Product, 'id'>): Promise<Product> => {
  const newProduct = await firebaseProductService.addProduct(productData);
  if (!newProduct) {
    throw new Error('Failed to create product');
  }
  return newProduct;
};

export const updateProduct = async (id: string, updates: Partial<Product>): Promise<Product> => {
  const success = await firebaseProductService.updateProduct(id, updates);
  if (!success) {
    throw new Error('Failed to update product');
  }
  
  // Return the updated product
  const result = await firebaseProductService.getAllProducts(1000);
  const updatedProduct = result.products.find(p => p.id === id);
  if (!updatedProduct) {
    throw new Error('Updated product not found');
  }
  return updatedProduct;
};

export const deleteProduct = async (id: string): Promise<void> => {
  const success = await firebaseProductService.deleteProduct(id);
  if (!success) {
    throw new Error('Failed to delete product');
  }
  
  // Also delete analytics data for this product
  await analyticsService.deleteProductAnalytics(id);
};

export const deleteAllPharmacyProducts = async (pharmacyId: string): Promise<void> => {
  // First get all products from this pharmacy to clean up their analytics
  const result = await firebaseProductService.getProductsByPharmacy(pharmacyId, 1000);
  const productIds = result.products.map(product => product.id);
  
  const success = await firebaseProductService.deleteAllPharmacyProducts(pharmacyId);
  if (!success) {
    throw new Error('Failed to delete all products');
  }
  
  // Clean up analytics for all deleted products
  for (const productId of productIds) {
    await analyticsService.deleteProductAnalytics(productId);
  }
};

export const removeDuplicateProducts = async (pharmacyId: string): Promise<void> => {
  const success = await firebaseProductService.removeDuplicateProducts(pharmacyId);
  if (!success) {
    throw new Error('Failed to remove duplicate products');
  }
};