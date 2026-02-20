// Property Types
export interface Property {
     id: string;
     title: string;
     slug: string;
     description: string;
     price: number;
     priceType: "sale" | "rent";
     status: PropertyStatus;
     featured: boolean;

     // Location
     address: Address;
     coordinates: Coordinates;
     city: string;
     state: string;
     country: string;
     zipCode: string;

     // Property Details
     propertyType: PropertyType;
     bedrooms: number;
     bathrooms: number;
     squareFeet: number;
     lotSize?: number;
     yearBuilt: number;
     floors?: number;
     garage?: number;
     parkingSpaces?: number;

     // Features & Amenities
     features: string[];
     amenities: string[];

     // Media
     images: PropertyImage[];
     virtualTour?: string;
     videoUrl?: string;

     // Agent & Listing
     agent: Agent;
     listedDate: string;
     updatedDate: string;

     // SEO
     metaTitle?: string;
     metaDescription?: string;
}

export interface Address {
     street: string;
     unit?: string;
     building?: string;
}

export interface Coordinates {
     lat: number;
     lng: number;
}

export interface PropertyImage {
     id: string;
     url: string;
     alt: string;
     isPrimary: boolean;
}

export type PropertyStatus = "active" | "pending" | "sold" | "rented" | "off-market";

export type PropertyType =
     | "house"
     | "apartment"
     | "condo"
     | "townhouse"
     | "villa"
     | "penthouse"
     | "land"
     | "commercial"
     | "industrial"
     | "mixed-use";

// Agent Types
export interface Agent {
     id: string;
     name: string;
     slug: string;
     email: string;
     phone: string;
     photo: string;
     title: string;
     bio: string;
     agency: Agency;
     socialLinks?: SocialLinks;
     properties: number;
     rating: number;
     reviewCount: number;
     specialties: string[];
     languages: string[];
     experience: number;
}

export interface Agency {
     id: string;
     name: string;
     slug: string;
     logo: string;
     description: string;
     address: string;
     phone: string;
     email: string;
     website?: string;
}

export interface SocialLinks {
     facebook?: string;
     twitter?: string;
     instagram?: string;
     linkedin?: string;
}

// User Types
export interface User {
     id: string;
     name: string;
     email: string;
     phone?: string;
     photo?: string;
     role: UserRole;
     savedProperties: string[];
     createdAt: string;
}

export type UserRole = "user" | "agent" | "admin";

// Search & Filter Types
export interface PropertySearchParams {
     query?: string;
     city?: string;
     state?: string;
     country?: string;
     propertyType?: PropertyType[];
     minPrice?: number;
     maxPrice?: number;
     priceType?: "sale" | "rent";
     bedrooms?: number[];
     bathrooms?: number[];
     minSquareFeet?: number;
     maxSquareFeet?: number;
     features?: string[];
     amenities?: string[];
     yearBuilt?: number;
     status?: PropertyStatus[];
     featured?: boolean;
     sortBy?: SortOption;
     sortOrder?: "asc" | "desc";
     page?: number;
     limit?: number;
}

export type SortOption =
     | "price"
     | "date"
     | "squareFeet"
     | "bedrooms"
     | "bathrooms"
     | "yearBuilt";

// Review Types
export interface Review {
     id: string;
     propertyId: string;
     agentId: string;
     userId: string;
     userName: string;
     rating: number;
     title: string;
     comment: string;
     createdAt: string;
     helpful: number;
}

// Lead/Contact Types
export interface Lead {
     id: string;
     type: LeadType;
     propertyId?: string;
     agentId?: string;
     userId?: string;
     name: string;
     email: string;
     phone: string;
     message: string;
     status: LeadStatus;
     createdAt: string;
     assignedTo?: string;
     notes?: string;
}

export type LeadType = "inquiry" | "viewing" | "offer" | "feedback";
export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "closed";

// API Response Types
export interface ApiResponse<T> {
     success: boolean;
     data?: T;
     error?: string;
     message?: string;
     pagination?: Pagination;
}

export interface Pagination {
     page: number;
     limit: number;
     total: number;
     totalPages: number;
     hasNext: boolean;
     hasPrev: boolean;
}

// Form Types
export interface ContactFormData {
     name: string;
     email: string;
     phone: string;
     message: string;
     propertyId?: string;
     agentId?: string;
}

export interface ViewingRequest {
     propertyId: string;
     agentId: string;
     preferredDate: string;
     preferredTime: string;
     name: string;
     email: string;
     phone: string;
     message?: string;
}

export interface PropertyListingForm {
     // Owner Info
     ownerName: string;
     ownerEmail: string;
     ownerPhone: string;

     // Property Info
     title: string;
     description: string;
     propertyType: PropertyType;
     price: number;
     priceType: "sale" | "rent";

     // Location
     street: string;
     city: string;
     state: string;
     zipCode: string;
     country: string;

     // Details
     bedrooms: number;
     bathrooms: number;
     squareFeet: number;
     yearBuilt: number;

     // Features
     features: string[];
     amenities: string[];

     // Images
     images: File[];
}
