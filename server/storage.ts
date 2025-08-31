import { 
  users, pharmacies, products,
  type User, type InsertUser,
  type Pharmacy, type InsertPharmacy,
  type Product, type InsertProduct
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Pharmacy methods
  getPharmacy(id: number): Promise<Pharmacy | undefined>;
  getPharmacyByEmail(email: string): Promise<Pharmacy | undefined>;
  getAllPharmacies(): Promise<Pharmacy[]>;
  createPharmacy(pharmacy: InsertPharmacy): Promise<Pharmacy>;
  
  // Product methods
  getProduct(id: number): Promise<Product | undefined>;
  getProducts(pharmacyId?: number): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, updates: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private pharmacies: Map<number, Pharmacy>;
  private products: Map<number, Product>;
  private currentUserId: number;
  private currentPharmacyId: number;
  private currentProductId: number;

  constructor() {
    this.users = new Map();
    this.pharmacies = new Map();
    this.products = new Map();
    this.currentUserId = 1;
    this.currentPharmacyId = 1;
    this.currentProductId = 1;
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Add mock pharmacies
    const pharmacy1: Pharmacy = {
      id: 1,
      name: 'Pharmacie Test Central',
      email: 'test@pharmaciecentral.com',
      address: '123 Avenue Mohammed V, Alger Centre, Alger',
      phoneNumber: '+213 21 123 456',
      googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Test+Central+Alger'
    };
    
    const pharmacy2: Pharmacy = {
      id: 2,
      name: 'Pharmacie Moderne Test',
      email: 'contact@pharmaciemoderne.dz',
      address: '456 Rue Didouche Mourad, Alger',
      phoneNumber: '+213 21 234 567',
      googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Moderne+Test+Alger'
    };
    
    this.pharmacies.set(1, pharmacy1);
    this.pharmacies.set(2, pharmacy2);
    this.currentPharmacyId = 3;

    // Add mock products
    const mockProducts: Product[] = [
      {
        id: 1,
        name: 'Paracétamol 500mg',
        description: 'Antalgique et antipyrétique pour traiter la douleur et la fièvre. Efficace contre les maux de tête et les douleurs musculaires.',
        type: 'Pharmaceutique',
        pharmacyLocation: 'Pharmacie Centrale - 123 Rue de la Santé, Paris',
        pharmacyComment: 'Disponible sans ordonnance. Conseils gratuits prodigués par nos pharmaciens.',
        price: 3.50,
        inStock: true,
        prescribedBy: 'Dr. Marie Dubois',
        pharmacyId: 1,
        imageUrl: null,
        phoneNumber: '+213 21 123 456',
        googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Centrale+Paris'
      },
      {
        id: 2,
        name: 'Crème Hydratante Visage',
        description: 'Crème hydratante enrichie en acide hyaluronique pour tous types de peau. Absorption rapide et fini non gras.',
        type: 'Cosmétique',
        pharmacyLocation: 'Pharmacie du Marché - 456 Avenue des Roses, Lyon',
        pharmacyComment: 'Produit dermatologiquement testé. Parfait pour les peaux sensibles.',
        price: 15.90,
        inStock: true,
        prescribedBy: null,
        pharmacyId: 1,
        imageUrl: null,
        phoneNumber: '+213 21 234 567',
        googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+du+Marché+Lyon'
      },
      {
        id: 3,
        name: 'Vitamines D3',
        description: 'Complément alimentaire en vitamine D3 pour maintenir une ossature normale et soutenir le système immunitaire.',
        type: 'Parapharma',
        pharmacyLocation: 'Pharmacie Moderne - 789 Boulevard de la Liberté, Marseille',
        pharmacyComment: 'Recommandé pour les carences en vitamine D. Posologie adaptée selon les besoins.',
        price: 12.30,
        inStock: false,
        prescribedBy: 'Dr. Jean Martin',
        pharmacyId: 2,
        imageUrl: null,
        phoneNumber: '+213 21 345 678',
        googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Moderne+Marseille'
      },
      {
        id: 4,
        name: 'Ibuprofène 400mg',
        description: 'Anti-inflammatoire non stéroïdien pour le traitement de la douleur et de l\'inflammation. Action rapide et efficace.',
        type: 'Pharmaceutique',
        pharmacyLocation: 'Pharmacie Saint-Martin - 321 Rue du Commerce, Toulouse',
        pharmacyComment: 'Médicament sur ordonnance. Consultation médicale recommandée avant utilisation.',
        price: 4.20,
        inStock: true,
        prescribedBy: 'Dr. Pierre Leroy',
        pharmacyId: 2,
        imageUrl: null,
        phoneNumber: '+213 21 456 789',
        googleMapsUrl: 'https://maps.google.com/?q=Pharmacie+Saint+Martin+Toulouse'
      }
    ];

    mockProducts.forEach(product => {
      this.products.set(product.id, product);
    });
    this.currentProductId = 5;
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Pharmacy methods
  async getPharmacy(id: number): Promise<Pharmacy | undefined> {
    return this.pharmacies.get(id);
  }

  async getPharmacyByEmail(email: string): Promise<Pharmacy | undefined> {
    return Array.from(this.pharmacies.values()).find(
      (pharmacy) => pharmacy.email === email,
    );
  }

  async getAllPharmacies(): Promise<Pharmacy[]> {
    return Array.from(this.pharmacies.values());
  }

  async createPharmacy(insertPharmacy: InsertPharmacy): Promise<Pharmacy> {
    const id = this.currentPharmacyId++;
    const pharmacy: Pharmacy = { ...insertPharmacy, id };
    this.pharmacies.set(id, pharmacy);
    return pharmacy;
  }

  // Product methods
  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProducts(pharmacyId?: number): Promise<Product[]> {
    const allProducts = Array.from(this.products.values());
    if (pharmacyId) {
      return allProducts.filter(product => product.pharmacyId === pharmacyId);
    }
    return allProducts;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const product: Product = { 
      ...insertProduct, 
      id,
      inStock: insertProduct.inStock ?? true,
      prescribedBy: insertProduct.prescribedBy ?? null,
      imageUrl: insertProduct.imageUrl ?? null,
      phoneNumber: insertProduct.phoneNumber ?? null,
      googleMapsUrl: insertProduct.googleMapsUrl ?? null
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product | undefined> {
    const existingProduct = this.products.get(id);
    if (!existingProduct) {
      return undefined;
    }
    const updatedProduct = { ...existingProduct, ...updates, id };
    this.products.set(id, updatedProduct);
    return updatedProduct;
  }

  async deleteProduct(id: number): Promise<boolean> {
    return this.products.delete(id);
  }
}

export const storage = new MemStorage();
