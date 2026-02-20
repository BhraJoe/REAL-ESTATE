import React from "react";
import Link from "next/link";
import { PropertyCard } from "@/components/property";
import { Button } from "@/components/ui";
import { properties } from "@/data/mockData";

export function FeaturedProperties() {
     const featuredProperties = properties.slice(0, 6);

     return (
          <section className="py-20 bg-[var(--neutral-50)]">
               <div className="container">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                         <span className="inline-block px-4 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary-dark)] font-medium text-sm rounded-full mb-4">
                              Featured Listings
                         </span>
                         <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                              Exceptional Properties
                         </h2>
                         <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                              Explore our handpicked selection of the most prestigious properties in prime locations
                         </p>
                    </div>

                    {/* Properties Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                         {featuredProperties.map((property) => (
                              <PropertyCard key={property.id} property={property} />
                         ))}
                    </div>

                    {/* View All Button */}
                    <div className="text-center">
                         <Link href="/properties?featured=true">
                              <Button variant="outline" size="lg">
                                   View All Featured Properties
                                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                   </svg>
                              </Button>
                         </Link>
                    </div>
               </div>
          </section>
     );
}
