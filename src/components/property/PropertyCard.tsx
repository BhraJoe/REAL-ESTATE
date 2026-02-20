"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Property } from "@/types";
import { Badge } from "@/components/ui";
import { formatPrice, formatNumber } from "@/data/mockData";

interface PropertyCardProps {
     property: Property;
     viewMode?: "grid" | "list";
     className?: string;
}

export function PropertyCard({ property, viewMode = "grid", className = "" }: PropertyCardProps) {
     const primaryImage = property.images.find((img) => img.isPrimary) || property.images[0];

     if (viewMode === "list") {
          return (
               <div className={`card flex flex-col md:flex-row ${className}`}>
                    <div className="relative w-full md:w-80 h-64 md:h-auto shrink-0">
                         <Image
                              src={primaryImage?.url || "/images/properties/placeholder.jpg"}
                              alt={primaryImage?.alt || property.title}
                              fill
                              className="object-cover"
                         />
                         {property.featured && (
                              <div className="absolute top-3 left-3">
                                   <Badge variant="featured">Featured</Badge>
                              </div>
                         )}
                         <div className="absolute top-3 right-3">
                              <Badge variant={property.priceType === "rent" ? "secondary" : "primary"}>
                                   For {property.priceType === "rent" ? "Rent" : "Sale"}
                              </Badge>
                         </div>
                    </div>

                    <div className="flex-1 p-5">
                         <div className="flex flex-col h-full">
                              <div className="flex-1">
                                   <div className="flex items-start justify-between gap-4 mb-2">
                                        <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)] line-clamp-2">
                                             {property.title}
                                        </h3>
                                   </div>

                                   <div className="flex items-center gap-2 text-[var(--text-muted)] mb-3">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-sm">
                                             {property.address.street}, {property.city}, {property.state}
                                        </span>
                                   </div>

                                   <div className="flex flex-wrap gap-4 mb-4 text-sm text-[var(--text-secondary)]">
                                        <div className="flex items-center gap-1.5">
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                             </svg>
                                             <span>{property.bedrooms} Beds</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                             </svg>
                                             <span>{property.bathrooms} Baths</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                             </svg>
                                             <span>{formatNumber(property.squareFeet)} sqft</span>
                                        </div>
                                   </div>

                                   <p className="text-[var(--text-secondary)] text-sm line-clamp-2">
                                        {property.description}
                                   </p>
                              </div>

                              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--border)]">
                                   <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center overflow-hidden">
                                             <Image
                                                  src={property.agent.photo}
                                                  alt={property.agent.name}
                                                  width={40}
                                                  height={40}
                                                  className="w-full h-full object-cover"
                                             />
                                        </div>
                                        <div>
                                             <p className="text-sm font-medium text-[var(--text-primary)]">
                                                  {property.agent.name}
                                             </p>
                                             <p className="text-xs text-[var(--text-muted)]">
                                                  {property.agent.title}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="text-right">
                                        <p className="text-2xl font-bold text-[var(--primary)]">
                                             {formatPrice(property.price, property.priceType)}
                                        </p>
                                   </div>
                              </div>
                         </div>
                    </div>
               </div>
          );
     }

     // Grid View
     return (
          <div className={`card group ${className}`}>
               {/* Image Section */}
               <div className="relative h-80 overflow-hidden">
                    <Image
                         src={primaryImage?.url || "/images/properties/placeholder.jpg"}
                         alt={primaryImage?.alt || property.title}
                         fill
                         className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    {/* Overlay Buttons */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent">
                         <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                              <Link href={`/properties/${property.slug}`} className="flex-1">
                                   <button className="w-full py-2 bg-white text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--secondary)] transition-colors">
                                        View Details
                                   </button>
                              </Link>
                              <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/40 transition-colors">
                                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                   </svg>
                              </button>
                         </div>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                         {property.featured && (
                              <Badge variant="featured">Featured</Badge>
                         )}
                         <Badge variant={property.priceType === "rent" ? "secondary" : "primary"}>
                              For {property.priceType === "rent" ? "Rent" : "Sale"}
                         </Badge>
                    </div>

                    {/* Price Tag */}
                    <div className="absolute top-3 right-3">
                         <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-lg text-lg font-bold text-[var(--primary)]">
                              {formatPrice(property.price, property.priceType)}
                         </span>
                    </div>
               </div>

               {/* Content Section */}
               <div className="p-5">
                    <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-2 line-clamp-1 group-hover:text-[var(--primary)] transition-colors">
                         <Link href={`/properties/${property.slug}`}>
                              {property.title}
                         </Link>
                    </h3>

                    <div className="flex items-center gap-2 text-[var(--text-muted)] mb-3">
                         <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                         </svg>
                         <span className="text-sm truncate">
                              {property.city}, {property.state}
                         </span>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-4 text-sm text-[var(--text-secondary)]">
                         <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                              </svg>
                              <span>{property.bedrooms} Beds</span>
                         </div>
                         <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                              </svg>
                              <span>{property.bathrooms} Baths</span>
                         </div>
                         <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                              </svg>
                              <span>{formatNumber(property.squareFeet)} sqft</span>
                         </div>
                    </div>

                    {/* Agent Info */}
                    <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
                         <div className="w-9 h-9 rounded-full bg-[var(--primary)]/10 flex items-center justify-center overflow-hidden">
                              <Image
                                   src={property.agent.photo}
                                   alt={property.agent.name}
                                   width={36}
                                   height={36}
                                   className="w-full h-full object-cover"
                              />
                         </div>
                         <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                                   {property.agent.name}
                              </p>
                              <p className="text-xs text-[var(--text-muted)]">
                                   {property.agent.agency.name}
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     );
}
