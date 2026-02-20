"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Header, Footer } from "@/components/layout";
import { Button, Badge, Input, Textarea, PropertyMap } from "@/components/ui";
import { PropertyCard } from "@/components/property";
import { properties, agents, formatPrice, formatNumber, getPropertyBySlug } from "@/data/mockData";

export default function PropertyDetailPage() {
     const params = useParams();
     const slug = params.slug as string;
     const property = getPropertyBySlug(slug);

     const [activeImage, setActiveImage] = useState(0);
     const [showContactForm, setShowContactForm] = useState(false);

     if (!property) {
          return (
               <>
                    <Header />
                    <main className="min-h-screen pt-24 flex items-center justify-center">
                         <div className="text-center">
                              <h1 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-4">
                                   Property Not Found
                              </h1>
                              <Link href="/properties">
                                   <Button>Browse Properties</Button>
                              </Link>
                         </div>
                    </main>
                    <Footer />
               </>
          );
     }

     const relatedProperties = properties
          .filter((p) => p.id !== property.id && p.propertyType === property.propertyType)
          .slice(0, 3);

     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Image Gallery */}
                    <section className="bg-white">
                         <div className="container py-6">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                   {/* Main Image */}
                                   <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                                        <Image
                                             src={property.images[activeImage]?.url || "/images/properties/placeholder.jpg"}
                                             alt={property.images[activeImage]?.alt || property.title}
                                             fill
                                             className="object-cover"
                                             priority
                                        />
                                        {property.featured && (
                                             <div className="absolute top-4 left-4">
                                                  <Badge variant="featured">Featured</Badge>
                                             </div>
                                        )}
                                   </div>

                                   {/* Thumbnail Grid */}
                                   <div className="grid grid-cols-2 gap-4">
                                        {property.images.slice(0, 4).map((image, index) => (
                                             <div
                                                  key={image.id}
                                                  className={`relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer ${activeImage === index ? "ring-2 ring-[var(--primary)]" : ""
                                                       }`}
                                                  onClick={() => setActiveImage(index)}
                                             >
                                                  <Image
                                                       src={image.url}
                                                       alt={image.alt}
                                                       fill
                                                       className="object-cover hover:scale-110 transition-transform duration-300"
                                                  />
                                             </div>
                                        ))}
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Property Details */}
                    <section className="py-8">
                         <div className="container">
                              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                   {/* Main Content */}
                                   <div className="lg:col-span-2 space-y-6">
                                        {/* Header */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                                  <div>
                                                       <Badge variant={property.priceType === "rent" ? "secondary" : "primary"} className="mb-2">
                                                            For {property.priceType === "rent" ? "Rent" : "Sale"}
                                                       </Badge>
                                                       <h1 className="font-heading text-2xl md:text-3xl font-bold text-[var(--text-primary)]">
                                                            {property.title}
                                                       </h1>
                                                  </div>
                                                  <div className="text-right">
                                                       <p className="text-3xl font-bold text-[var(--primary)]">
                                                            {formatPrice(property.price, property.priceType)}
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="flex items-center gap-2 text-[var(--text-muted)] mb-4">
                                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                  </svg>
                                                  <span>
                                                       {property.address.street}{property.address.unit ? `, ${property.address.unit}` : ""}, {property.city}, {property.state} {property.zipCode}
                                                  </span>
                                             </div>

                                             {/* Quick Stats */}
                                             <div className="flex flex-wrap gap-6 py-4 border-y border-[var(--border)]">
                                                  <div className="flex items-center gap-2">
                                                       <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                                       </svg>
                                                       <span className="font-semibold">{property.bedrooms}</span>
                                                       <span className="text-[var(--text-muted)]">Bedrooms</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                                                       </svg>
                                                       <span className="font-semibold">{property.bathrooms}</span>
                                                       <span className="text-[var(--text-muted)]">Bathrooms</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                                       </svg>
                                                       <span className="font-semibold">{formatNumber(property.squareFeet)}</span>
                                                       <span className="text-[var(--text-muted)]">Sq Ft</span>
                                                  </div>
                                                  <div className="flex items-center gap-2">
                                                       <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                       </svg>
                                                       <span className="font-semibold">{property.yearBuilt}</span>
                                                       <span className="text-[var(--text-muted)]">Year Built</span>
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Description */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-4">
                                                  Description
                                             </h2>
                                             <p className="text-[var(--text-secondary)] leading-relaxed">
                                                  {property.description}
                                             </p>
                                        </div>

                                        {/* Features */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-4">
                                                  Features
                                             </h2>
                                             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                  {property.features.map((feature) => (
                                                       <div key={feature} className="flex items-center gap-2">
                                                            <svg className="w-5 h-5 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            <span className="text-[var(--text-secondary)]">{feature}</span>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>

                                        {/* Amenities */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-4">
                                                  Amenities
                                             </h2>
                                             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                  {property.amenities.map((amenity) => (
                                                       <div key={amenity} className="flex items-center gap-2">
                                                            <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            <span className="text-[var(--text-secondary)]">{amenity}</span>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>

                                        {/* Map Placeholder */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-4">
                                                  Location
                                             </h2>
                                             <PropertyMap
                                                  street={property.address.street}
                                                  city={property.city}
                                                  state={property.state}
                                                  zipCode={property.zipCode}
                                                  lat={property.coordinates.lat}
                                                  lng={property.coordinates.lng}
                                                  propertyTitle={property.title}
                                             />
                                        </div>
                                   </div>

                                   {/* Sidebar */}
                                   <div className="space-y-6">
                                        {/* Agent Card */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                                             <div className="flex items-center gap-4 mb-4">
                                                  <div className="w-16 h-16 rounded-full overflow-hidden bg-[var(--neutral-200)]">
                                                       <Image
                                                            src={property.agent.photo}
                                                            alt={property.agent.name}
                                                            width={64}
                                                            height={64}
                                                            className="w-full h-full object-cover"
                                                       />
                                                  </div>
                                                  <div>
                                                       <h3 className="font-semibold text-[var(--text-primary)]">
                                                            {property.agent.name}
                                                       </h3>
                                                       <p className="text-sm text-[var(--text-muted)]">
                                                            {property.agent.title}
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="flex items-center gap-2 mb-4">
                                                  <div className="flex">
                                                       {[...Array(5)].map((_, i) => (
                                                            <svg
                                                                 key={i}
                                                                 className={`w-4 h-4 ${i < Math.floor(property.agent.rating)
                                                                      ? "text-[var(--secondary)]"
                                                                      : "text-[var(--neutral-300)]"
                                                                      }`}
                                                                 fill="currentColor"
                                                                 viewBox="0 0 20 20"
                                                            >
                                                                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                       ))}
                                                  </div>
                                                  <span className="text-sm font-medium">{property.agent.rating}</span>
                                                  <span className="text-sm text-[var(--text-muted)]">({property.agent.reviewCount} reviews)</span>
                                             </div>

                                             {!showContactForm ? (
                                                  <div className="space-y-3">
                                                       <Button className="w-full" onClick={() => setShowContactForm(true)}>
                                                            Contact Agent
                                                       </Button>
                                                       <Button variant="outline" className="w-full">
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                            </svg>
                                                            {property.agent.phone}
                                                       </Button>
                                                  </div>
                                             ) : (
                                                  <form className="space-y-3">
                                                       <Input placeholder="Your Name" />
                                                       <Input placeholder="Your Email" type="email" />
                                                       <Input placeholder="Your Phone" type="tel" />
                                                       <Textarea placeholder="I'm interested in this property..." rows={3} />
                                                       <Button type="submit" className="w-full">
                                                            Send Message
                                                       </Button>
                                                       <Button
                                                            type="button"
                                                            variant="ghost"
                                                            className="w-full"
                                                            onClick={() => setShowContactForm(false)}
                                                       >
                                                            Cancel
                                                       </Button>
                                                  </form>
                                             )}
                                        </div>

                                        {/* Quick Facts */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h3 className="font-semibold text-[var(--text-primary)] mb-4">
                                                  Quick Facts
                                             </h3>
                                             <div className="space-y-3 text-sm">
                                                  <div className="flex justify-between">
                                                       <span className="text-[var(--text-muted)]">Property Type</span>
                                                       <span className="font-medium capitalize">{property.propertyType}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-[var(--text-muted)]">Year Built</span>
                                                       <span className="font-medium">{property.yearBuilt}</span>
                                                  </div>
                                                  {property.lotSize && (
                                                       <div className="flex justify-between">
                                                            <span className="text-[var(--text-muted)]">Lot Size</span>
                                                            <span className="font-medium">{property.lotSize} acres</span>
                                                       </div>
                                                  )}
                                                  {property.garage && (
                                                       <div className="flex justify-between">
                                                            <span className="text-[var(--text-muted)]">Garage</span>
                                                            <span className="font-medium">{property.garage} cars</span>
                                                       </div>
                                                  )}
                                                  <div className="flex justify-between">
                                                       <span className="text-[var(--text-muted)]">Status</span>
                                                       <span className="font-medium capitalize">{property.status}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-[var(--text-muted)]">Listed</span>
                                                       <span className="font-medium">
                                                            {new Date(property.listedDate).toLocaleDateString()}
                                                       </span>
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Share */}
                                        <div className="bg-white rounded-xl p-6 shadow-sm">
                                             <h3 className="font-semibold text-[var(--text-primary)] mb-4">
                                                  Share This Property
                                             </h3>
                                             <div className="flex gap-2">
                                                  <button className="flex-1 p-2 bg-[var(--neutral-100)] rounded-lg hover:bg-[var(--neutral-200)] transition-colors">
                                                       <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                                       </svg>
                                                  </button>
                                                  <button className="flex-1 p-2 bg-[var(--neutral-100)] rounded-lg hover:bg-[var(--neutral-200)] transition-colors">
                                                       <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                                       </svg>
                                                  </button>
                                                  <button className="flex-1 p-2 bg-[var(--neutral-100)] rounded-lg hover:bg-[var(--neutral-200)] transition-colors">
                                                       <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                                       </svg>
                                                  </button>
                                                  <button className="flex-1 p-2 bg-[var(--neutral-100)] rounded-lg hover:bg-[var(--neutral-200)] transition-colors">
                                                       <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                                       </svg>
                                                  </button>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Related Properties */}
                    {relatedProperties.length > 0 && (
                         <section className="py-12 bg-white">
                              <div className="container">
                                   <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-6">
                                        Related Properties
                                   </h2>
                                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {relatedProperties.map((p) => (
                                             <PropertyCard key={p.id} property={p} />
                                        ))}
                                   </div>
                              </div>
                         </section>
                    )}
               </main>
               <Footer />
          </>
     );
}
