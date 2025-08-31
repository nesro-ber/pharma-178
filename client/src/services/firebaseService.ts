import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where, updateDoc, deleteDoc, doc, getDoc, orderBy, limit, startAfter, DocumentSnapshot } from 'firebase/firestore';
import type { Product, Pharmacy } from '../lib/types';

// Products Service
export const firebaseProductService = {
  // Get all products with pagination
  async getAllProducts(pageSize: number = 12, lastDoc?: DocumentSnapshot): Promise<{ products: Product[], hasMore: boolean, lastDoc?: DocumentSnapshot }> {
    try {
      let q = query(
        collection(db, "products"),
        orderBy("createdAt", "desc"),
        limit(pageSize)
      );
      
      if (lastDoc) {
        q = query(
          collection(db, "products"),
          orderBy("createdAt", "desc"),
          startAfter(lastDoc),
          limit(pageSize)
        );
      }
      
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];
      
      querySnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() } as Product);
      });
      
      const hasMore = querySnapshot.docs.length === pageSize;
      const newLastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
      
      return { products, hasMore, lastDoc: newLastDoc };
    } catch (error) {
      console.error("Error getting products:", error);
      return { products: [], hasMore: false };
    }
  },

  // Get products by pharmacy ID with pagination
  async getProductsByPharmacy(pharmacyId: string, pageSize: number = 12, lastDoc?: DocumentSnapshot): Promise<{ products: Product[], hasMore: boolean, lastDoc?: DocumentSnapshot }> {
    try {
      // First try with orderBy and where (requires composite index)
      let q = query(
        collection(db, "products"),
        where("pharmacyId", "==", pharmacyId),
        orderBy("createdAt", "desc"),
        limit(pageSize)
      );
      
      if (lastDoc) {
        q = query(
          collection(db, "products"),
          where("pharmacyId", "==", pharmacyId),
          orderBy("createdAt", "desc"),
          startAfter(lastDoc),
          limit(pageSize)
        );
      }
      
      const querySnapshot = await getDocs(q);
      const products: Product[] = [];
      
      querySnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() } as Product);
      });
      
      const hasMore = querySnapshot.docs.length === pageSize;
      const newLastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
      
      return { products, hasMore, lastDoc: newLastDoc };
    } catch (error) {
      console.error("Error getting pharmacy products with pagination:", error);
      return { products: [], hasMore: false };
    }
  },

  // Add a new product
  async addProduct(product: Omit<Product, 'id'>): Promise<Product | null> {
    try {
      // Validate required fields
      if (!product.pharmacyId) {
        throw new Error('pharmacyId is required');
      }

      const docRef = await addDoc(collection(db, "products"), {
        ...product,
        createdAt: new Date().toISOString()
      });
      
      const newProduct = { id: docRef.id, ...product } as Product;
      return newProduct;
    } catch (error) {
      console.error("Error adding product:", error);
      console.error("Product data:", product);
      return null;
    }
  },

  // Update a product
  async updateProduct(id: string, updates: Partial<Product>): Promise<boolean> {
    try {
      const productRef = doc(db, "products", id);
      await updateDoc(productRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error("Error updating product:", error);
      return false;
    }
  },

  // Delete a product
  async deleteProduct(id: string): Promise<boolean> {
    try {
      await deleteDoc(doc(db, "products", id));
      return true;
    } catch (error) {
      console.error("Error deleting product:", error);
      return false;
    }
  },

  // Delete all products for a specific pharmacy
  async deleteAllPharmacyProducts(pharmacyId: string): Promise<boolean> {
    try {
      console.log(`Starting deletion of all products for pharmacy ${pharmacyId}`);
      
      // First, get all products for this pharmacy
      const q = query(collection(db, "products"), where("pharmacyId", "==", pharmacyId));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.docs.length === 0) {
        console.log('No products found to delete');
        return true;
      }
      
      console.log(`Found ${querySnapshot.docs.length} products to delete`);
      
      // Delete products in batches to avoid overwhelming Firebase
      const batchSize = 10;
      const docs = querySnapshot.docs;
      
      for (let i = 0; i < docs.length; i += batchSize) {
        const batch = docs.slice(i, i + batchSize);
        const deletePromises = batch.map(doc => {
          console.log(`Deleting product: ${doc.id}`);
          return deleteDoc(doc.ref);
        });
        await Promise.all(deletePromises);
        console.log(`Deleted batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(docs.length/batchSize)}`);
      }
      
      console.log(`Successfully deleted ${docs.length} products for pharmacy ${pharmacyId}`);
      return true;
    } catch (error) {
      console.error("Error deleting all pharmacy products:", error);
      return false;
    }
  },

  // Remove duplicate products based on name and pharmacy
  async removeDuplicateProducts(pharmacyId: string): Promise<boolean> {
    try {
      console.log(`Checking for duplicate products for pharmacy ${pharmacyId}`);
      
      const q = query(collection(db, "products"), where("pharmacyId", "==", pharmacyId));
      const querySnapshot = await getDocs(q);
      
      // Group products by name
      const productsByName = new Map<string, any[]>();
      querySnapshot.docs.forEach((doc) => {
        const product = { id: doc.id, ...doc.data() } as Product;
        const name = product.name;
        if (!productsByName.has(name)) {
          productsByName.set(name, []);
        }
        productsByName.get(name)!.push({ doc, product });
      });
      
      // Find and delete duplicates (keep the first one, delete the rest)
      let duplicatesDeleted = 0;
      for (const [name, products] of Array.from(productsByName.entries())) {
        if (products.length > 1) {
          console.log(`Found ${products.length} duplicates for product: ${name}`);
          // Keep the first one, delete the rest
          for (let i = 1; i < products.length; i++) {
            await deleteDoc(products[i].doc.ref);
            duplicatesDeleted++;
            console.log(`Deleted duplicate: ${products[i].product.id}`);
          }
        }
      }
      
      console.log(`Removed ${duplicatesDeleted} duplicate products`);
      return true;
    } catch (error) {
      console.error("Error removing duplicate products:", error);
      return false;
    }
  }
};

// Pharmacies Service
export const firebasePharmacyService = {
  // Get all pharmacies (exclude grossiste accounts)
  async getAllPharmacies(): Promise<Pharmacy[]> {
    try {
      // Only get from pharmacies collection, grossistes are in a separate collection
      const querySnapshot = await getDocs(collection(db, "pharmacies"));
      const pharmacies: Pharmacy[] = [];
      
      querySnapshot.forEach((doc) => {
        pharmacies.push({ id: doc.id, ...doc.data() } as Pharmacy);
      });
      
      return pharmacies;
    } catch (error) {
      console.error("Error getting pharmacies:", error);
      return [];
    }
  },

  // Get pharmacy by ID
  async getPharmacyById(id: string): Promise<Pharmacy | null> {
    try {
      const docRef = doc(db, "pharmacies", id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Pharmacy;
      }
      return null;
    } catch (error) {
      console.error("Error getting pharmacy:", error);
      return null;
    }
  },

  // Add a new pharmacy (usually done during registration)
  async addPharmacy(pharmacy: Omit<Pharmacy, 'id'>): Promise<Pharmacy | null> {
    try {
      const docRef = await addDoc(collection(db, "pharmacies"), {
        ...pharmacy,
        createdAt: new Date().toISOString()
      });
      
      const newPharmacy = { id: docRef.id, ...pharmacy } as Pharmacy;
      return newPharmacy;
    } catch (error) {
      console.error("Error adding pharmacy:", error);
      return null;
    }
  },

  // Update pharmacy information
  async updatePharmacy(id: string, updates: Partial<Pharmacy>): Promise<boolean> {
    try {
      const pharmacyRef = doc(db, "pharmacies", id);
      await updateDoc(pharmacyRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error("Error updating pharmacy:", error);
      return false;
    }
  }
};