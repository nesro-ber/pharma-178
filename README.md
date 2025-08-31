# Overview

This is a full-stack pharmacy management application called "Pharma Digital" that connects pharmacies with patients through a modern web platform. The application allows pharmacies to list their products and patients to search for medications and pharmacy locations. It features a React frontend with TypeScript, an Express.js backend, and uses Drizzle ORM with PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/UI components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: React hooks for local state, TanStack Query for server state management
- **Routing**: Single-page application with modal-based navigation
- **Design System**: Custom theme with CSS variables, responsive design using Tailwind's utility classes

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for pharmacies and products
- **Request Handling**: JSON body parsing, URL-encoded form support, and comprehensive error handling
- **Development Setup**: Vite middleware integration for hot module replacement in development
- **Build Process**: ESBuild for server bundling, separate client and server build processes

## Data Layer
- **Database**: Firebase Firestore for real-time NoSQL database operations
- **Authentication**: Firebase Authentication with email/password login system
- **Data Validation**: Zod validation for form inputs and API requests
- **Real-time Updates**: Firestore listeners for live data synchronization

## Database Schema (Firestore Collections)
- **pharmacies**: Pharmacy profiles with contact information, location data, and Firebase user ID
- **products**: Medicine and healthcare product catalog with pricing, stock status, and pharmacy associations
- **Authentication**: Managed by Firebase Authentication service

## Authentication & Authorization
- **Authentication**: Firebase Authentication with email/password for pharmacy accounts
- **Session Management**: Firebase handles authentication state and session persistence
- **Registration**: New pharmacy registration with automatic Firebase user creation
- **Access Control**: Pharmacy owners can manage only their own products

# External Dependencies

## Database Services
- **Firebase Firestore**: Real-time NoSQL database for storing pharmacies and products
- **Firebase Authentication**: User authentication and session management service

## UI Components & Styling
- **Radix UI**: Headless component library for accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Shadcn/UI**: Component system built on top of Radix UI and Tailwind CSS

## Development Tools
- **Vite**: Fast build tool and development server with React plugin
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for production server builds

## Third-party Integrations
- **Google Maps**: Integration for pharmacy location display and navigation
- **Pexels Images**: Default product images when custom images aren't provided
- **React Hook Form**: Form handling with Zod schema validation
- **Date-fns**: Date manipulation and formatting utilities

## Hosting & Deployment
- **Replit**: Development environment with specialized plugins for error handling and code mapping
- **Firebase**: Backend services including authentication, database, and hosting capabilities
- **Production Ready**: User registration system, real-time data synchronization, and professional pagination system
- **Performance**: Pagination loads 12 products at a time for optimal loading speeds
- **Scalability**: Ready for multiple pharmacies and thousands of products