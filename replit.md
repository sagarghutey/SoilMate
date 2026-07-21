# SoilMate - Educational Soil Health Monitor

## Overview

SoilMate is an educational web application designed to help users learn about soil health through interactive soil analysis. The app combines modern web technologies with educational content to create an engaging learning experience. Users can capture soil samples using their device camera, receive AI-powered soil health analysis, get personalized plant recommendations, and track their progress through a gamified achievement system.

The application features a friendly, environment-focused UI with multilingual support (English/Hindi), location-based weather integration, and comprehensive educational content about soil health and gardening.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript in a Vite-powered single-page application
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **State Management**: React hooks with custom state management for camera, location, soil analysis, and gamification features
- **Routing**: Wouter for lightweight client-side routing
- **Data Fetching**: TanStack Query for server state management and caching

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful endpoints for weather data, soil tests, achievements, and questionnaires
- **Development Setup**: Vite middleware integration for hot module replacement in development
- **Data Storage**: In-memory storage with planned database migration using Drizzle ORM

### Component Architecture
- **Modular Components**: Highly componentized architecture with dedicated modules for:
  - Camera integration and image capture
  - Soil analysis with client-side image processing
  - Location services and weather data
  - Gamification system with achievements and progress tracking
  - Educational content and plant recommendations
- **Custom Hooks**: Specialized hooks for camera (`use-camera`), location (`use-location`), soil analysis (`use-soil-analysis`), and gamification (`use-gamification`)
- **UI Components**: Complete design system using shadcn/ui with custom theming for environmental aesthetics

### Client-Side Processing
- **Image Analysis**: Canvas-based RGB/HSV color analysis for soil health assessment
- **Camera Integration**: WebRTC API implementation with device camera access
- **Geolocation**: HTML5 Geolocation API for location-based features
- **Local Storage**: Comprehensive client-side data persistence for user progress, soil tests, and achievements

### Styling and Theming
- **CSS Framework**: Tailwind CSS with custom color palette focused on natural, earth-friendly tones
- **Design System**: Environment-themed UI with green-focused color scheme
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Typography**: Multiple font families including Inter, Architects Daughter, and custom font loading

### Internationalization
- **Language Support**: English and Hindi translations with dynamic language switching
- **Translation Service**: Custom language service with localStorage persistence
- **UI Localization**: Complete UI translation coverage including form elements and educational content

### Educational Features
- **Mascot System**: Animated character guide for user interaction
- **Achievement System**: Badge-based gamification with progress tracking
- **Plant Database**: Comprehensive plant recommendation engine with suitability scoring
- **Educational Content**: Contextual tips, challenges, and soil care guidance

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Neon Database**: Cloud PostgreSQL database service via `@neondatabase/serverless`
- **Schema Management**: Centralized schema definitions with Zod validation

### Third-Party APIs
- **Weather Service**: OpenWeatherMap API integration for location-based weather data
- **Reverse Geocoding**: OpenStreetMap API for address resolution from coordinates

### UI and Design Libraries
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Icons**: Lucide React for consistent iconography
- **Styling**: Tailwind CSS with PostCSS processing and Autoprefixer
- **Animations**: CSS-based animations with Tailwind animation utilities

### Development Tools
- **Build System**: Vite with React plugin and hot reload capabilities
- **TypeScript**: Full TypeScript support with strict configuration
- **Code Quality**: ESBuild for production bundling
- **Development Features**: Replit integration with runtime error modal and cartographer plugin

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Class Management**: clsx and class-variance-authority for dynamic CSS classes
- **Form Handling**: React Hook Form with Zod resolvers for form validation
- **Image Processing**: HTML5 Canvas API for client-side image analysis

### Storage and Session Management
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions
- **Client Storage**: Browser localStorage for user preferences and progress tracking
- **Query Caching**: TanStack Query for intelligent data caching and synchronization