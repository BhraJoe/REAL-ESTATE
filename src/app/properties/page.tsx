"use client";

import React, { useState, useMemo } from "react";
import { Header, Footer } from "@/components/layout";
import { PropertyCard } from "@/components/property";
import { Button, Input, Select, Badge } from "@/components/ui";
import { properties } from "@/data/mockData";
import { Property, PropertyType } from "@/types";

const propertyTypes = [
     { value: "", label: "All Types" },
     { value: "house", label: "House" },
     { value: "apartment", label: "Apartment" },
     { value: "condo", label: "Condo" },
     { value: "villa", label: "Villa" },
     { value: "penthouse", label: "Penthouse" },
     { value: "townhouse", label: "Townhouse" },
];

const sortOptions = [
     { value: "date-desc", label: "Newest First" },
     { value: "price-asc", label: "Price: Low to High" },
     { value: "price-desc", label: "Price: High to Low" },
     { value: "sqft-desc", label: "Largest First" },
];

export default function PropertiesPage() {
     const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
     const [showFilters, setShowFilters] = useState(false);

     // Filter states
     const [searchQuery, setSearchQuery] = useState("");
     const [typeFilter, setTypeFilter] = useState("");
     const [priceType, setPriceType] = useState<"all" | "sale" | "rent">("all");
     const [minPrice, setMinPrice] = useState("");
     const [maxPrice, setMaxPrice] = useState("");
     const [bedrooms, setBedrooms] = useState("");
     const [bathrooms, setBathrooms] = useState("");
     const [sortBy, setSortBy] = useState("date-desc");

     // Filter and sort properties
     const filteredProperties = useMemo(() => {
          let result = [...properties];

          // Search filter
          if (searchQuery) {
               const query = searchQuery.toLowerCase();
               result = result.filter(
                    (p) =>
                         p.title.toLowerCase().includes(query) ||
                         p.city.toLowerCase().includes(query) ||
                         p.state.toLowerCase().includes(query) ||
                         p.address.street.toLowerCase().includes(query)
               );
          }

          // Type filter
          if (typeFilter) {
               result = result.filter((p) => p.propertyType === typeFilter);
          }

          // Price type filter
          if (priceType !== "all") {
               result = result.filter((p) => p.priceType === priceType);
          }

          // Price range filter
          if (minPrice) {
               result = result.filter((p) => p.price >= parseInt(minPrice));
          }
          if (maxPrice) {
               result = result.filter((p) => p.price <= parseInt(maxPrice));
          }

          // Bedrooms filter
          if (bedrooms) {
               result = result.filter((p) => p.bedrooms >= parseInt(bedrooms));
          }

          // Bathrooms filter
          if (bathrooms) {
               result = result.filter((p) => p.bathrooms >= parseInt(bathrooms));
          }

          // Sorting
          switch (sortBy) {
               case "price-asc":
                    result.sort((a, b) => a.price - b.price);
                    break;
               case "price-desc":
                    result.sort((a, b) => b.price - a.price);
                    break;
               case "sqft-desc":
                    result.sort((a, b) => b.squareFeet - a.squareFeet);
                    break;
               case "date-desc":
               default:
                    result.sort((a, b) => new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime());
          }

          return result;
     }, [searchQuery, typeFilter, priceType, minPrice, maxPrice, bedrooms, bathrooms, sortBy]);

     const clearFilters = () => {
          setSearchQuery("");
          setTypeFilter("");
          setPriceType("all");
          setMinPrice("");
          setMaxPrice("");
          setBedrooms("");
          setBathrooms("");
          setSortBy("date-desc");
     };

     const hasActiveFilters = searchQuery || typeFilter || priceType !== "all" || minPrice || maxPrice || bedrooms || bathrooms;

     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Page Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                   Properties
                              </h1>
                              <p className="text-white/80">
                                   {filteredProperties.length} properties available
                              </p>
                         </div>
                    </div>

                    <div className="container py-8">
                         {/* Search and Filter Bar */}
                         <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
                              <div className="flex flex-col lg:flex-row gap-4">
                                   {/* Search Input */}
                                   <div className="flex-1">
                                        <Input
                                             placeholder="Search by location, property name..."
                                             value={searchQuery}
                                             onChange={(e) => setSearchQuery(e.target.value)}
                                             leftIcon={
                                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                  </svg>
                                             }
                                        />
                                   </div>

                                   {/* Type Filter */}
                                   <div className="w-full lg:w-48">
                                        <Select
                                             value={typeFilter}
                                             onChange={(e) => setTypeFilter(e.target.value)}
                                             options={propertyTypes}
                                        />
                                   </div>

                                   {/* Price Type Toggle */}
                                   <div className="flex rounded-lg overflow-hidden border border-[var(--border)]">
                                        <button
                                             onClick={() => setPriceType("all")}
                                             className={`px-4 py-2 text-sm font-medium transition-colors ${priceType === "all"
                                                       ? "bg-[var(--primary)] text-white"
                                                       : "bg-white text-[var(--text-secondary)] hover:bg-[var(--neutral-50)]"
                                                  }`}
                                        >
                                             All
                                        </button>
                                        <button
                                             onClick={() => setPriceType("sale")}
                                             className={`px-4 py-2 text-sm font-medium transition-colors ${priceType === "sale"
                                                       ? "bg-[var(--primary)] text-white"
                                                       : "bg-white text-[var(--text-secondary)] hover:bg-[var(--neutral-50)]"
                                                  }`}
                                        >
                                             Sale
                                        </button>
                                        <button
                                             onClick={() => setPriceType("rent")}
                                             className={`px-4 py-2 text-sm font-medium transition-colors ${priceType === "rent"
                                                       ? "bg-[var(--primary)] text-white"
                                                       : "bg-white text-[var(--text-secondary)] hover:bg-[var(--neutral-50)]"
                                                  }`}
                                        >
                                             Rent
                                        </button>
                                   </div>

                                   {/* Mobile Filter Toggle */}
                                   <button
                                        onClick={() => setShowFilters(!showFilters)}
                                        className="lg:hidden btn bg-[var(--neutral-100)] text-[var(--text-primary)]"
                                   >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                        </svg>
                                        Filters
                                        {hasActiveFilters && (
                                             <span className="w-2 h-2 bg-[var(--secondary)] rounded-full" />
                                        )}
                                   </button>

                                   {/* Sort Dropdown */}
                                   <div className="hidden lg:block w-48">
                                        <Select
                                             value={sortBy}
                                             onChange={(e) => setSortBy(e.target.value)}
                                             options={sortOptions}
                                        />
                                   </div>
                              </div>

                              {/* Advanced Filters */}
                              {showFilters && (
                                   <div className="mt-4 pt-4 border-t border-[var(--border)] animate-fade-in">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                             <Input
                                                  label="Min Price"
                                                  type="number"
                                                  placeholder="$0"
                                                  value={minPrice}
                                                  onChange={(e) => setMinPrice(e.target.value)}
                                             />
                                             <Input
                                                  label="Max Price"
                                                  type="number"
                                                  placeholder="Any"
                                                  value={maxPrice}
                                                  onChange={(e) => setMaxPrice(e.target.value)}
                                             />
                                             <Select
                                                  label="Bedrooms"
                                                  value={bedrooms}
                                                  onChange={(e) => setBedrooms(e.target.value)}
                                                  options={[
                                                       { value: "", label: "Any" },
                                                       { value: "1", label: "1+" },
                                                       { value: "2", label: "2+" },
                                                       { value: "3", label: "3+" },
                                                       { value: "4", label: "4+" },
                                                       { value: "5", label: "5+" },
                                                  ]}
                                             />
                                             <Select
                                                  label="Bathrooms"
                                                  value={bathrooms}
                                                  onChange={(e) => setBathrooms(e.target.value)}
                                                  options={[
                                                       { value: "", label: "Any" },
                                                       { value: "1", label: "1+" },
                                                       { value: "2", label: "2+" },
                                                       { value: "3", label: "3+" },
                                                       { value: "4", label: "4+" },
                                                  ]}
                                             />
                                        </div>
                                        <div className="mt-4 flex justify-between items-center">
                                             <button
                                                  onClick={clearFilters}
                                                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] text-sm font-medium"
                                             >
                                                  Clear all filters
                                             </button>
                                             <div className="lg:hidden">
                                                  <Select
                                                       value={sortBy}
                                                       onChange={(e) => setSortBy(e.target.value)}
                                                       options={sortOptions}
                                                  />
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </div>

                         {/* Active Filters */}
                         {hasActiveFilters && (
                              <div className="flex flex-wrap gap-2 mb-6">
                                   {searchQuery && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setSearchQuery("")}>
                                             Search: {searchQuery} ×
                                        </Badge>
                                   )}
                                   {typeFilter && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setTypeFilter("")}>
                                             {propertyTypes.find((t) => t.value === typeFilter)?.label} ×
                                        </Badge>
                                   )}
                                   {priceType !== "all" && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setPriceType("all")}>
                                             For {priceType} ×
                                        </Badge>
                                   )}
                                   {minPrice && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setMinPrice("")}>
                                             Min: ${parseInt(minPrice).toLocaleString()} ×
                                        </Badge>
                                   )}
                                   {maxPrice && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setMaxPrice("")}>
                                             Max: ${parseInt(maxPrice).toLocaleString()} ×
                                        </Badge>
                                   )}
                                   {bedrooms && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setBedrooms("")}>
                                             {bedrooms}+ Beds ×
                                        </Badge>
                                   )}
                                   {bathrooms && (
                                        <Badge variant="primary" className="cursor-pointer" onClick={() => setBathrooms("")}>
                                             {bathrooms}+ Baths ×
                                        </Badge>
                                   )}
                              </div>
                         )}

                         {/* Results Header */}
                         <div className="flex items-center justify-between mb-6">
                              <p className="text-[var(--text-secondary)]">
                                   Showing <span className="font-semibold text-[var(--text-primary)]">{filteredProperties.length}</span> properties
                              </p>

                              {/* View Mode Toggle */}
                              <div className="flex items-center gap-2">
                                   <button
                                        onClick={() => setViewMode("grid")}
                                        className={`p-2 rounded-lg transition-colors ${viewMode === "grid"
                                                  ? "bg-[var(--primary)] text-white"
                                                  : "bg-white text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                                             }`}
                                        aria-label="Grid view"
                                   >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                        </svg>
                                   </button>
                                   <button
                                        onClick={() => setViewMode("list")}
                                        className={`p-2 rounded-lg transition-colors ${viewMode === "list"
                                                  ? "bg-[var(--primary)] text-white"
                                                  : "bg-white text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                                             }`}
                                        aria-label="List view"
                                   >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                        </svg>
                                   </button>
                              </div>
                         </div>

                         {/* Properties Grid/List */}
                         {filteredProperties.length > 0 ? (
                              <div
                                   className={
                                        viewMode === "grid"
                                             ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                             : "space-y-6"
                                   }
                              >
                                   {filteredProperties.map((property) => (
                                        <PropertyCard
                                             key={property.id}
                                             property={property}
                                             viewMode={viewMode}
                                        />
                                   ))}
                              </div>
                         ) : (
                              <div className="text-center py-20">
                                   <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[var(--neutral-100)] flex items-center justify-center">
                                        <svg className="w-10 h-10 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                   </div>
                                   <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-2">
                                        No properties found
                                   </h3>
                                   <p className="text-[var(--text-muted)] mb-6">
                                        Try adjusting your filters or search criteria
                                   </p>
                                   <Button onClick={clearFilters}>Clear Filters</Button>
                              </div>
                         )}

                         {/* Pagination */}
                         {filteredProperties.length > 0 && (
                              <div className="flex justify-center mt-12">
                                   <div className="flex items-center gap-2">
                                        <Button variant="outline" size="sm" disabled>
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                             </svg>
                                             Previous
                                        </Button>
                                        <Button variant="primary" size="sm" className="w-10">
                                             1
                                        </Button>
                                        <Button variant="outline" size="sm" disabled>
                                             Next
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                             </svg>
                                        </Button>
                                   </div>
                              </div>
                         )}
                    </div>
               </main>
               <Footer />
          </>
     );
}
