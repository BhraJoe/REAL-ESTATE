"use client";

import React, { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Button, Input, Select, Textarea } from "@/components/ui";

const propertyTypes = [
     { value: "house", label: "House" },
     { value: "apartment", label: "Apartment" },
     { value: "condo", label: "Condo" },
     { value: "villa", label: "Villa" },
     { value: "penthouse", label: "Penthouse" },
     { value: "townhouse", label: "Townhouse" },
];

const bedroomOptions = [
     { value: "1", label: "1" },
     { value: "2", label: "2" },
     { value: "3", label: "3" },
     { value: "4", label: "4" },
     { value: "5", label: "5" },
     { value: "6", label: "6" },
     { value: "7", label: "7" },
     { value: "8", label: "8" },
     { value: "9", label: "9" },
     { value: "10", label: "10+" },
];

const bathroomOptions = [
     { value: "1", label: "1" },
     { value: "2", label: "2" },
     { value: "3", label: "3" },
     { value: "4", label: "4" },
     { value: "5", label: "5" },
     { value: "6", label: "6" },
     { value: "7", label: "7" },
     { value: "8", label: "8" },
];

export default function ListPropertyPage() {
     const [currentStep, setCurrentStep] = useState(1);
     const [formData, setFormData] = useState({
          // Step 1: Basic Info
          title: "",
          description: "",
          propertyType: "",
          price: "",
          priceType: "sale",

          // Step 2: Location
          street: "",
          city: "",
          state: "",
          zipCode: "",
          country: "USA",

          // Step 3: Details
          bedrooms: "",
          bathrooms: "",
          squareFeet: "",
          yearBuilt: "",
          lotSize: "",
          floors: "",
          garage: "",

          // Step 4: Contact
          ownerName: "",
          ownerEmail: "",
          ownerPhone: "",
     });
     const [isSubmitting, setIsSubmitting] = useState(false);
     const [submitted, setSubmitted] = useState(false);

     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
          const { name, value } = e.target;
          setFormData((prev) => ({ ...prev, [name]: value }));
     };

     const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
     const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setIsSubmitting(true);

          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 2000));

          setIsSubmitting(false);
          setSubmitted(true);
     };

     if (submitted) {
          return (
               <>
                    <Header />
                    <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                         <div className="container py-20">
                              <div className="max-w-lg mx-auto text-center">
                                   <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--success)]/10 flex items-center justify-center">
                                        <svg className="w-10 h-10 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                   </div>
                                   <h1 className="font-heading text-3xl font-bold text-[var(--text-primary)] mb-4">
                                        Property Submitted Successfully!
                                   </h1>
                                   <p className="text-[var(--text-muted)] mb-8">
                                        Thank you for listing your property with Luxury Estates. Our team will review your submission and contact you within 24-48 hours.
                                   </p>
                                   <div className="flex gap-4 justify-center">
                                        <a href="/">
                                             <Button>Back to Home</Button>
                                        </a>
                                        <a href="/properties">
                                             <Button variant="outline">View Listings</Button>
                                        </a>
                                   </div>
                              </div>
                         </div>
                    </main>
                    <Footer />
               </>
          );
     }

     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Page Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                   List Your Property
                              </h1>
                              <p className="text-white/80">
                                   Reach thousands of potential buyers and renters
                              </p>
                         </div>
                    </div>

                    <div className="container py-12">
                         {/* Progress Steps */}
                         <div className="max-w-3xl mx-auto mb-12">
                              <div className="flex items-center justify-between">
                                   {[1, 2, 3, 4].map((step) => (
                                        <React.Fragment key={step}>
                                             <div className="flex flex-col items-center">
                                                  <div
                                                       className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${currentStep >= step
                                                                 ? "bg-[var(--primary)] text-white"
                                                                 : "bg-[var(--neutral-200)] text-[var(--text-muted)]"
                                                            }`}
                                                  >
                                                       {currentStep > step ? (
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                       ) : (
                                                            step
                                                       )}
                                                  </div>
                                                  <span className="text-sm mt-2 text-[var(--text-muted)]">
                                                       {step === 1 && "Basic Info"}
                                                       {step === 2 && "Location"}
                                                       {step === 3 && "Details"}
                                                       {step === 4 && "Contact"}
                                                  </span>
                                             </div>
                                             {step < 4 && (
                                                  <div className={`flex-1 h-1 mx-2 ${currentStep > step ? "bg-[var(--primary)]" : "bg-[var(--neutral-200)]"}`} />
                                             )}
                                        </React.Fragment>
                                   ))}
                              </div>
                         </div>

                         {/* Form */}
                         <div className="max-w-3xl mx-auto">
                              <form onSubmit={handleSubmit}>
                                   {/* Step 1: Basic Info */}
                                   {currentStep === 1 && (
                                        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                                                  Basic Information
                                             </h2>

                                             <Input
                                                  label="Property Title"
                                                  name="title"
                                                  placeholder="e.g., Luxury Penthouse with City Views"
                                                  value={formData.title}
                                                  onChange={handleChange}
                                                  required
                                             />

                                             <Textarea
                                                  label="Description"
                                                  name="description"
                                                  placeholder="Describe your property..."
                                                  value={formData.description}
                                                  onChange={handleChange}
                                                  rows={5}
                                                  required
                                             />

                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Select
                                                       label="Property Type"
                                                       name="propertyType"
                                                       value={formData.propertyType}
                                                       onChange={handleChange}
                                                       options={propertyTypes}
                                                  />

                                                  <div>
                                                       <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                                                            Listing Type
                                                       </label>
                                                       <div className="flex rounded-lg overflow-hidden border border-[var(--border)]">
                                                            <button
                                                                 type="button"
                                                                 onClick={() => setFormData((prev) => ({ ...prev, priceType: "sale" }))}
                                                                 className={`flex-1 py-2.5 text-sm font-medium transition-colors ${formData.priceType === "sale"
                                                                           ? "bg-[var(--primary)] text-white"
                                                                           : "bg-white text-[var(--text-secondary)]"
                                                                      }`}
                                                            >
                                                                 For Sale
                                                            </button>
                                                            <button
                                                                 type="button"
                                                                 onClick={() => setFormData((prev) => ({ ...prev, priceType: "rent" }))}
                                                                 className={`flex-1 py-2.5 text-sm font-medium transition-colors ${formData.priceType === "rent"
                                                                           ? "bg-[var(--primary)] text-white"
                                                                           : "bg-white text-[var(--text-secondary)]"
                                                                      }`}
                                                            >
                                                                 For Rent
                                                            </button>
                                                       </div>
                                                  </div>
                                             </div>

                                             <Input
                                                  label={formData.priceType === "sale" ? "Sale Price ($)" : "Monthly Rent ($)"}
                                                  name="price"
                                                  type="number"
                                                  placeholder={formData.priceType === "sale" ? "e.g., 2500000" : "e.g., 5000"}
                                                  value={formData.price}
                                                  onChange={handleChange}
                                                  required
                                             />
                                        </div>
                                   )}

                                   {/* Step 2: Location */}
                                   {currentStep === 2 && (
                                        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                                                  Property Location
                                             </h2>

                                             <Input
                                                  label="Street Address"
                                                  name="street"
                                                  placeholder="123 Main Street"
                                                  value={formData.street}
                                                  onChange={handleChange}
                                                  required
                                             />

                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Input
                                                       label="City"
                                                       name="city"
                                                       placeholder="New York"
                                                       value={formData.city}
                                                       onChange={handleChange}
                                                       required
                                                  />

                                                  <Input
                                                       label="State"
                                                       name="state"
                                                       placeholder="NY"
                                                       value={formData.state}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                             </div>

                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Input
                                                       label="ZIP Code"
                                                       name="zipCode"
                                                       placeholder="10001"
                                                       value={formData.zipCode}
                                                       onChange={handleChange}
                                                       required
                                                  />

                                                  <Input
                                                       label="Country"
                                                       name="country"
                                                       placeholder="USA"
                                                       value={formData.country}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                             </div>
                                        </div>
                                   )}

                                   {/* Step 3: Details */}
                                   {currentStep === 3 && (
                                        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                                                  Property Details
                                             </h2>

                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                  <Select
                                                       label="Bedrooms"
                                                       name="bedrooms"
                                                       value={formData.bedrooms}
                                                       onChange={handleChange}
                                                       options={bedroomOptions}
                                                  />

                                                  <Select
                                                       label="Bathrooms"
                                                       name="bathrooms"
                                                       value={formData.bathrooms}
                                                       onChange={handleChange}
                                                       options={bathroomOptions}
                                                  />

                                                  <Input
                                                       label="Square Feet"
                                                       name="squareFeet"
                                                       type="number"
                                                       placeholder="e.g., 2500"
                                                       value={formData.squareFeet}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                             </div>

                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                  <Input
                                                       label="Year Built"
                                                       name="yearBuilt"
                                                       type="number"
                                                       placeholder="e.g., 2020"
                                                       value={formData.yearBuilt}
                                                       onChange={handleChange}
                                                  />

                                                  <Input
                                                       label="Lot Size (acres)"
                                                       name="lotSize"
                                                       type="number"
                                                       step="0.01"
                                                       placeholder="e.g., 0.5"
                                                       value={formData.lotSize}
                                                       onChange={handleChange}
                                                  />

                                                  <Input
                                                       label="Garage Spaces"
                                                       name="garage"
                                                       type="number"
                                                       placeholder="e.g., 2"
                                                       value={formData.garage}
                                                       onChange={handleChange}
                                                  />
                                             </div>
                                        </div>
                                   )}

                                   {/* Step 4: Contact */}
                                   {currentStep === 4 && (
                                        <div className="bg-white rounded-xl p-8 shadow-sm space-y-6">
                                             <h2 className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                                                  Your Contact Information
                                             </h2>
                                             <p className="text-[var(--text-muted)] text-sm">
                                                  We'll contact you to verify your listing and discuss next steps.
                                             </p>

                                             <Input
                                                  label="Full Name"
                                                  name="ownerName"
                                                  placeholder="John Doe"
                                                  value={formData.ownerName}
                                                  onChange={handleChange}
                                                  required
                                             />

                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Input
                                                       label="Email Address"
                                                       name="ownerEmail"
                                                       type="email"
                                                       placeholder="john@example.com"
                                                       value={formData.ownerEmail}
                                                       onChange={handleChange}
                                                       required
                                                  />

                                                  <Input
                                                       label="Phone Number"
                                                       name="ownerPhone"
                                                       type="tel"
                                                       placeholder="+1 (555) 000-0000"
                                                       value={formData.ownerPhone}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                             </div>
                                        </div>
                                   )}

                                   {/* Navigation Buttons */}
                                   <div className="flex justify-between mt-6">
                                        {currentStep > 1 ? (
                                             <Button type="button" variant="outline" onClick={prevStep}>
                                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                  </svg>
                                                  Previous
                                             </Button>
                                        ) : (
                                             <div />
                                        )}

                                        {currentStep < 4 ? (
                                             <Button type="button" onClick={nextStep}>
                                                  Next
                                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                  </svg>
                                             </Button>
                                        ) : (
                                             <Button type="submit" isLoading={isSubmitting}>
                                                  Submit Property
                                             </Button>
                                        )}
                                   </div>
                              </form>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     );
}
