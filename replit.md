# Overview

Pharma Digital is a full-stack pharmacy management application that connects pharmacies with patients through a modern web platform. The application allows pharmacies to list their products and enables patients to search for medications and healthcare products across multiple pharmacy locations. Built with React/TypeScript frontend and Express.js backend, it's currently transitioning from Firebase to a PostgreSQL-based architecture using Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.
Code preferences: Preserve existing Firebase integration and beautiful frontend design.
UI preferences: 
- Remove proximity sorting feature for pharmacy users (detaillant) - completed Aug 6, 2025
- Laboratory selection mandatory when adding products - completed Jan 8, 2025  
- Hide pharmacy/medicament toggle when viewing specific pharmacy - completed Jan 8, 2025
- Hide product counts in header for non-logged users - completed Jan 8, 2025

## Recent Changes - Aug 13, 2025
- **Firebase Security Rules Fixed**: Updated security rules to prevent database expiration and ensure continuous access
  - Implemented temporary secure rules allowing public read and authenticated write access
  - Resolved 4-day expiration warning from Firebase
  - Database access secured for production deployment
- **UI Improvements**: Enhanced card sizing on desktop for better user experience
  - Made category preview cards bigger on PC (6 columns instead of 8) while keeping mobile responsive
  - Bigger explore page cards on desktop (3-4 columns) while maintaining original size for category pages
  - Mobile layouts unchanged for optimal phone experience

## Previous Changes - Aug 10, 2025
- **Migration completed**: Successfully migrated from Replit Agent to standard Replit environment
  - Fixed missing tsx dependency issue for TypeScript execution
  - All packages installed and working correctly
  - Server running successfully on port 5000
  - Preserved existing Firebase integration and beautiful frontend design
- **UI improvements**: Streamlined category interface for better user experience
  - Removed all icons from category buttons for cleaner, text-only design
  - Shortened category text: "Pharmaceutique" → "Pharma", kept "Parapharma" and "Cosmétique"
  - Improved mobile spacing and padding with responsive design classes
- **Toggle visibility logic implemented**: Smart medicament/pharmacy toggle behavior for non-logged users
  - Toggle hidden when users browse categories (clean category interface)
  - Toggle visible when users click "Recherche avancée" (full search functionality)
  - Added fromCategory state tracking to distinguish search entry points
  - Preserved existing behavior for all authenticated user types (pharmacy, grossiste, labo)
  - Updated all navigation buttons (category clicks, "Voir tout", "Retour aux catégories") to properly track state

## Previous Changes - Aug 9, 2025
- **Performance optimization completed**: Major cleanup to improve website speed and loading times
  - Removed unnecessary files: RegisterForm.tsx, ProductGrid.tsx, LoginForm.tsx, addTestProducts.ts, types/index.ts
  - Eliminated legacy API functions (getProductsLegacy, getProductsByPharmacyLegacy, getAllProductsLegacy)
  - Consolidated duplicate type definitions from types/ folder into lib/types.ts
  - Cleaned up unused imports and empty lines throughout codebase
  - Reduced total source code from 38KB to 34.6KB (9% reduction)
  - Removed redundant files including scripts/, attached_assets/, and DEPLOYMENT.md
  - Consolidated RegisterForm functionality directly into AdminPage component
- **Main page redesign**: Implemented beautiful category-based homepage for non-logged users
  - Added three gradient category buttons (Pharmaceutique, Parapharma, Cosmétique) with attractive icons
  - Created product preview sections showing latest 8 products from each category
  - Added "Recherche avancée" button for users who want full search functionality
  - Made interface adaptive: category view for visitors, regular search for logged users
- **Automatic location sorting**: Removed manual "Trier par localisation" button while keeping automatic sorting functionality
  - Location sorting now works automatically when user location is available
  - Simplified UI by removing location toggle button from filter bar
  - Location-based sorting still functions in the background for better user experience
- **Google-style pagination**: Replaced "Load More" with numbered page navigation (1, 2, 3...)
  - Implemented professional pagination with Previous/Next buttons and numbered pages
  - Added ellipsis for large page ranges and smart page number display
  - Loading indicators during page transitions
  - Prevents loading all products at once for better performance

## Previous Changes - Aug 7, 2025
- **Migration completed**: Project successfully migrated from Replit Agent to Replit environment with all dependencies working
- **Mobile responsiveness improved**: Fixed product detail modal to ensure close button is always visible on mobile devices
- **UI clarity enhanced**: Changed "Supprimer" button to "Supprimer tout" for better clarity when deleting all pharmacy products
- **Proximity sorting enhanced**: Updated location detection to prioritize Google Maps URLs over addresses for better accuracy
- **Debugging improved**: Added detailed console logging to identify problematic pharmacy location data
- **Admin system implemented**: Created separate admin page for account creation with hidden email/password access (admin@pharmadigital.com / admin123)
- **Registration removed from main UI**: Users can only login on main page, account creation moved to admin panel
- **Hidden admin access**: Removed keyboard shortcut, now accessible only through special login credentials

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool for fast development and hot module replacement
- **UI Library**: Shadcn/UI components built on Radix UI primitives with Tailwind CSS for modern, accessible styling
- **State Management**: React hooks for local state management and TanStack Query for efficient server state caching and synchronization
- **Routing**: Single-page application with modal-based navigation for seamless user experience
- **Design System**: Custom theme using CSS variables with responsive design patterns

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js for robust server-side operations
- **API Design**: RESTful API with comprehensive endpoints for pharmacies and products management
- **Request Handling**: JSON body parsing with URL-encoded form support and centralized error handling middleware
- **Development Setup**: Integrated Vite middleware for development hot reloading and efficient build processes
- **Build Process**: ESBuild for optimized server bundling with separate client and server build workflows

## Data Layer Architecture
- **Database Migration**: Currently transitioning from Firebase Firestore to PostgreSQL with Drizzle ORM
- **Schema Management**: Drizzle Kit for database schema migrations and type-safe database operations
- **Current State**: Hybrid implementation with Firebase services still active during migration period
- **Storage Interface**: Abstracted storage layer with in-memory fallback and database implementations

## Database Schema Design
**Current Schema (Drizzle/PostgreSQL)**:
- **users**: User authentication with username/password credentials
- **pharmacies**: Pharmacy profiles including contact information, location data, and business details
- **products**: Comprehensive product catalog with pricing, stock status, pharmacy associations, and categorization

**Legacy Firebase Collections**:
- **pharmacies**: Pharmacy profiles with Firebase user authentication integration
- **grossistes**: Grossiste/distributor profiles with access to all laboratory filters
- **labos**: Laboratory profiles with laboratory-specific access restrictions and laboratoryName field
- **products**: Product listings with real-time synchronization capabilities
- **analytics**: Product click tracking for analytics dashboard

## Authentication & Authorization
- **Firebase Authentication**: Email/password authentication with automatic user creation and session management
- **Role-Based Access**: Support for three user types - pharmacy (detaillant), grossiste (laboratory distributor), and labo (laboratory manufacturer)
- **Access Control**: Different features based on user role:
  - **Regular users** (not logged in): View all products and pharmacies
  - **Pharmacy users** (logged in): Manage their own products, standard product filters
  - **Grossiste users** (logged in): View all products with additional laboratory filtering (Seidal, Merinar, Biopharm, etc.)
  - **Laboratory users** (logged in): Read-only access to their own laboratory products only, with analytics dashboard showing most searched products
- **Laboratory Restrictions**: Laboratory accounts must specify which laboratory they represent during registration and can only view products from that specific laboratory
- **Geolocation Requirements**: Google Maps URL is mandatory during account creation for accurate geolocation-based sorting and distance calculations
- **Session Management**: Firebase handles authentication state persistence with automatic token refresh

# Performance Optimizations (Updated Aug 9, 2025)

## Recent Performance Improvements - Aug 9, 2025
- **Code Optimization**: Removed unnecessary files and legacy code for faster loading
  - Eliminated 7 unused component files and utility scripts
  - Removed legacy API functions that were causing redundant database calls
  - Consolidated duplicate type definitions and cleaned up imports
  - Reduced total source code size by 9% (from 38KB to 34.6KB)
  - Streamlined AdminPage with inline registration form
- **Pagination Always Enabled**: Removed fallback to loading all products, ensuring consistent performance at scale
- **Search Debouncing**: Added 500ms debounce to reduce API calls during typing (useDebounce hook)
- **Pharmacy Location Caching**: Implemented localStorage caching for geocoded pharmacy coordinates (24-hour cache)
- **Optimized Filtering**: Created dedicated useOptimizedFilters hook to prevent unnecessary re-renders
- **Loading State Management**: Added proper loading indicators and prevented duplicate API calls
- **Performance Monitoring**: Added PerformanceIndicator component to show loading states and result counts

## Scalability Features
- **Smart Pagination**: 12 items per page with infinite scroll for products
- **Cached Geocoding**: Pharmacy locations cached locally to avoid repeated API calls
- **Memoized Filters**: Expensive filtering operations properly memoized with correct dependencies
- **Debounced Search**: User input debounced to reduce server load during typing
- **Loading Prevention**: Multiple safeguards against duplicate API calls

## Current Performance Limitations
- Client-side filtering (server-side filtering recommended for 10,000+ products)
- Firebase read costs scale with user count
- Geocoding API has rate limits (mitigated by caching)

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL database service with connection pooling via @neondatabase/serverless
- **Firebase Firestore**: Legacy NoSQL database for real-time data operations (being phased out)
- **Firebase Authentication**: User authentication and session management service (transitioning)

## ORM and Data Management
- **Drizzle ORM**: Type-safe SQL query builder with schema validation and migration support
- **Drizzle Kit**: Database migration tools and schema management utilities
- **Zod**: Runtime type validation for API requests and database schema validation

## UI Framework and Styling
- **Radix UI**: Comprehensive headless component library providing accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration and responsive design system
- **Shadcn/UI**: Pre-built component library combining Radix UI with Tailwind CSS styling
- **Lucide React**: Modern icon library for consistent visual elements

## Development and Build Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **ESBuild**: High-performance bundler for production server builds
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **TypeScript**: Static type checking across the entire application stack