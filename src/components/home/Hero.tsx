"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, Input, Select } from "@/components/ui";

const propertyTypes = [
     { value: "", label: "All Types" },
     { value: "house", label: "House" },
     { value: "apartment", label: "Apartment" },
     { value: "condo", label: "Condo" },
     { value: "villa", label: "Villa" },
     { value: "penthouse", label: "Penthouse" },
     { value: "townhouse", label: "Townhouse" },
];

const priceRanges = [
     { value: "", label: "Any Price" },
     { value: "0-500000", label: "$0 - $500K" },
     { value: "500000-1000000", label: "$500K - $1M" },
     { value: "1000000-2500000", label: "$1M - $2.5M" },
     { value: "2500000-5000000", label: "$2.5M - $5M" },
     { value: "5000000-10000000", label: "$5M - $10M" },
     { value: "10000000-", label: "$10M+" },
];

const bedroomOptions = [
     { value: "", label: "Any Beds" },
     { value: "1", label: "1+" },
     { value: "2", label: "2+" },
     { value: "3", label: "3+" },
     { value: "4", label: "4+" },
     { value: "5", label: "5+" },
];

export function Hero() {
     const [searchType, setSearchType] = useState<"sale" | "rent">("sale");
     const [location, setLocation] = useState("");
     const [propertyType, setPropertyType] = useState("");
     const [priceRange, setPriceRange] = useState("");
     const [bedrooms, setBedrooms] = useState("");

     const handleSearch = (e: React.FormEvent) => {
          e.preventDefault();
          const params = new URLSearchParams();
          if (searchType) params.set("type", searchType);
          if (location) params.set("q", location);
          if (propertyType) params.set("propertyType", propertyType);
          if (priceRange) params.set("price", priceRange);
          if (bedrooms) params.set("bedrooms", bedrooms);

          window.location.href = `/properties?${params.toString()}`;
     };

     return (
          <section className="relative min-h-[90vh] flex items-center">
               {/* Background Image */}
               <div className="absolute inset-0">
                    <div
                         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                         style={{
                              backgroundImage: `linear-gradient(to bottom, rgba(26, 54, 93, 0.7) 0%, rgba(26, 54, 93, 0.5) 50%, rgba(26, 54, 93, 0.8) 100%), url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80')`,
                         }}
                    />
               </div>

               {/* Content */}
               <div className="relative z-10 w-full pt-20">
                    <div className="container">
                         <div className="max-w-3xl mx-auto text-center mb-16">
                              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
                                   Find Your Dream <span className="text-[var(--secondary)]">Luxury</span> Home
                              </h1>
                              <p className="text-lg md:text-xl text-white/90 mb-8 animate-fade-in delay-100">
                                   Discover exceptional properties in the world's most desirable locations.
                                   Your journey to luxury living starts here.
                              </p>
                         </div>

                         {/* Search Box */}
                         <div className="max-w-5xl mx-auto animate-fade-in delay-200">
                              <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6">
                                   {/* Type Toggle */}
                                   <div className="flex gap-2 mb-4">
                                        <button
                                             type="button"
                                             onClick={() => setSearchType("sale")}
                                             className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${searchType === "sale"
                                                  ? "bg-[var(--primary)] text-white"
                                                  : "bg-[var(--neutral-100)] text-[var(--text-secondary)] hover:bg-[var(--neutral-200)]"
                                                  }`}
                                        >
                                             For Sale
                                        </button>
                                        <button
                                             type="button"
                                             onClick={() => setSearchType("rent")}
                                             className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all ${searchType === "rent"
                                                  ? "bg-[var(--primary)] text-white"
                                                  : "bg-[var(--neutral-100)] text-[var(--text-secondary)] hover:bg-[var(--neutral-200)]"
                                                  }`}
                                        >
                                             For Rent
                                        </button>
                                   </div>

                                   {/* Search Form */}
                                   <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                                        <div className="lg:col-span-2">
                                             <Input
                                                  type="text"
                                                  placeholder="Enter location, city, or ZIP code"
                                                  value={location}
                                                  onChange={(e) => setLocation(e.target.value)}
                                                  className="w-full"
                                             />
                                        </div>
                                        <div>
                                             <Select
                                                  value={propertyType}
                                                  onChange={(e) => setPropertyType(e.target.value)}
                                                  options={propertyTypes}
                                                  className="w-full"
                                             />
                                        </div>
                                        <div>
                                             <Select
                                                  value={priceRange}
                                                  onChange={(e) => setPriceRange(e.target.value)}
                                                  options={priceRanges}
                                                  className="w-full"
                                             />
                                        </div>
                                        <div>
                                             <Select
                                                  value={bedrooms}
                                                  onChange={(e) => setBedrooms(e.target.value)}
                                                  options={bedroomOptions}
                                                  className="w-full"
                                             />
                                        </div>
                                        <div className="lg:col-span-5">
                                             <Button type="submit" className="w-full md:w-auto">
                                                  Search Properties
                                             </Button>
                                        </div>
                                   </form>
                              </div>
                         </div>
                    </div>
               </div>

               {/* Scroll Indicator */}
               <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="flex flex-col items-center text-white/70">
                         <span className="text-sm mb-2">Scroll Down</span>
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                         </svg>
                    </div>
               </div>
          </section>
     );
}
