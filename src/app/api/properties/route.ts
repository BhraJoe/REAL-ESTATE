import { NextRequest, NextResponse } from "next/server";
import { properties, agents, agencies } from "@/data/mockData";
import { Property, PropertySearchParams, PropertyType } from "@/types";

export async function GET(request: NextRequest) {
     const { searchParams } = new URL(request.url);

     // Parse query parameters
     const query = searchParams.get("q")?.toLowerCase();
     const propertyType = searchParams.get("propertyType");
     const priceType = searchParams.get("priceType") as "sale" | "rent" | null;
     const minPrice = searchParams.get("minPrice");
     const maxPrice = searchParams.get("maxPrice");
     const bedrooms = searchParams.get("bedrooms");
     const bathrooms = searchParams.get("bathrooms");
     const featured = searchParams.get("featured");
     const city = searchParams.get("city")?.toLowerCase();
     const state = searchParams.get("state")?.toLowerCase();
     const status = searchParams.get("status");

     // Pagination
     const page = parseInt(searchParams.get("page") || "1");
     const limit = parseInt(searchParams.get("limit") || "20");

     // Sorting
     const sortBy = searchParams.get("sortBy") || "date";
     const sortOrder = searchParams.get("sortOrder") || "desc";

     // Filter properties
     let filteredProperties = [...properties];

     // Search query
     if (query) {
          filteredProperties = filteredProperties.filter(
               (p) =>
                    p.title.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    p.city.toLowerCase().includes(query) ||
                    p.state.toLowerCase().includes(query) ||
                    p.address.street.toLowerCase().includes(query)
          );
     }

     // Property type filter
     if (propertyType) {
          filteredProperties = filteredProperties.filter(
               (p) => p.propertyType === propertyType
          );
     }

     // Price type filter (sale/rent)
     if (priceType) {
          filteredProperties = filteredProperties.filter(
               (p) => p.priceType === priceType
          );
     }

     // Price range filter
     if (minPrice) {
          filteredProperties = filteredProperties.filter(
               (p) => p.price >= parseInt(minPrice)
          );
     }
     if (maxPrice) {
          filteredProperties = filteredProperties.filter(
               (p) => p.price <= parseInt(maxPrice)
          );
     }

     // Bedrooms filter
     if (bedrooms) {
          filteredProperties = filteredProperties.filter(
               (p) => p.bedrooms >= parseInt(bedrooms)
          );
     }

     // Bathrooms filter
     if (bathrooms) {
          filteredProperties = filteredProperties.filter(
               (p) => p.bathrooms >= parseInt(bathrooms)
          );
     }

     // Featured filter
     if (featured === "true") {
          filteredProperties = filteredProperties.filter((p) => p.featured);
     }

     // City filter
     if (city) {
          filteredProperties = filteredProperties.filter(
               (p) => p.city.toLowerCase() === city
          );
     }

     // State filter
     if (state) {
          filteredProperties = filteredProperties.filter(
               (p) => p.state.toLowerCase() === state
          );
     }

     // Status filter
     if (status) {
          filteredProperties = filteredProperties.filter((p) => p.status === status);
     } else {
          // Default to active properties only
          filteredProperties = filteredProperties.filter((p) => p.status === "active");
     }

     // Sort properties
     switch (sortBy) {
          case "price":
               filteredProperties.sort((a, b) =>
                    sortOrder === "asc" ? a.price - b.price : b.price - a.price
               );
               break;
          case "squareFeet":
               filteredProperties.sort((a, b) =>
                    sortOrder === "asc"
                         ? a.squareFeet - b.squareFeet
                         : b.squareFeet - a.squareFeet
               );
               break;
          case "bedrooms":
               filteredProperties.sort((a, b) =>
                    sortOrder === "asc" ? a.bedrooms - b.bedrooms : b.bedrooms - a.bedrooms
               );
               break;
          case "bathrooms":
               filteredProperties.sort((a, b) =>
                    sortOrder === "asc"
                         ? a.bathrooms - b.bathrooms
                         : b.bathrooms - a.bathrooms
               );
               break;
          case "date":
          default:
               filteredProperties.sort((a, b) =>
                    sortOrder === "asc"
                         ? new Date(a.listedDate).getTime() - new Date(b.listedDate).getTime()
                         : new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime()
               );
     }

     // Calculate pagination
     const total = filteredProperties.length;
     const totalPages = Math.ceil(total / limit);
     const startIndex = (page - 1) * limit;
     const endIndex = startIndex + limit;
     const paginatedProperties = filteredProperties.slice(startIndex, endIndex);

     // Return response
     return NextResponse.json({
          success: true,
          data: paginatedProperties,
          pagination: {
               page,
               limit,
               total,
               totalPages,
               hasNext: page < totalPages,
               hasPrev: page > 1,
          },
     });
}

// POST - Create a new property (for admin/agent use)
export async function POST(request: NextRequest) {
     try {
          const body = await request.json();

          // In a real application, you would:
          // 1. Validate the user is authenticated and has permission
          // 2. Validate the property data
          // 3. Save to database

          // Create new property object
          const newProperty: Property = {
               id: `prop-${Date.now()}`,
               title: body.title,
               slug: body.title.toLowerCase().replace(/\s+/g, "-"),
               description: body.description,
               price: body.price,
               priceType: body.priceType,
               status: "active",
               featured: body.featured || false,
               address: body.address,
               coordinates: body.coordinates,
               city: body.city,
               state: body.state,
               country: body.country || "USA",
               zipCode: body.zipCode,
               propertyType: body.propertyType,
               bedrooms: body.bedrooms,
               bathrooms: body.bathrooms,
               squareFeet: body.squareFeet,
               lotSize: body.lotSize,
               yearBuilt: body.yearBuilt,
               floors: body.floors,
               garage: body.garage,
               parkingSpaces: body.parkingSpaces,
               features: body.features || [],
               amenities: body.amenities || [],
               images: body.images || [],
               virtualTour: body.virtualTour,
               videoUrl: body.videoUrl,
               agent: body.agentId
                    ? agents.find((a) => a.id === body.agentId) || agents[0]
                    : agents[0],
               listedDate: new Date().toISOString(),
               updatedDate: new Date().toISOString(),
               metaTitle: body.metaTitle,
               metaDescription: body.metaDescription,
          };

          // In a real app, you would save to database
          // properties.push(newProperty);

          return NextResponse.json({
               success: true,
               data: newProperty,
               message: "Property created successfully",
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    error: "Failed to create property",
               },
               { status: 400 }
          );
     }
}
