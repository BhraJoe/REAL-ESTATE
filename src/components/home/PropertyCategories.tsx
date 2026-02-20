import React from "react";
import Link from "next/link";
import { propertyCategories } from "@/data/mockData";

export function PropertyCategories() {
     const categoryIcons: Record<string, React.ReactNode> = {
          house: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
               </svg>
          ),
          apartment: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
               </svg>
          ),
          condo: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
               </svg>
          ),
          villa: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
               </svg>
          ),
          penthouse: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
               </svg>
          ),
          townhouse: (
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
               </svg>
          ),
     };

     return (
          <section className="py-20 bg-white">
               <div className="container">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                         <span className="inline-block px-4 py-1.5 bg-[var(--primary)]/10 text-[var(--primary)] font-medium text-sm rounded-full mb-4">
                              Browse by Type
                         </span>
                         <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                              Explore Property Categories
                         </h2>
                         <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                              Find the perfect property type that suits your lifestyle and preferences
                         </p>
                    </div>

                    {/* Categories Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                         {propertyCategories.map((category) => (
                              <Link
                                   key={category.id}
                                   href={`/properties?propertyType=${category.id}`}
                                   className="group"
                              >
                                   <div className="flex flex-col items-center p-6 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:shadow-lg transition-all duration-300 bg-white">
                                        <div className="w-16 h-16 rounded-full bg-[var(--primary)]/5 flex items-center justify-center mb-4 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white transition-colors">
                                             {categoryIcons[category.id] || categoryIcons.house}
                                        </div>
                                        <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                                             {category.name}
                                        </h3>
                                        <p className="text-sm text-[var(--text-muted)]">
                                             {category.count.toLocaleString()} listings
                                        </p>
                                   </div>
                              </Link>
                         ))}
                    </div>
               </div>
          </section>
     );
}
