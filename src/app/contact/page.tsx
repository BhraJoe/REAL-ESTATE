"use client";

import React, { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Button, Input, Textarea, Select } from "@/components/ui";

export default function ContactPage() {
     const [formData, setFormData] = useState({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
     });
     const [isSubmitting, setIsSubmitting] = useState(false);
     const [submitted, setSubmitted] = useState(false);

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setIsSubmitting(true);

          // Simulate form submission
          await new Promise((resolve) => setTimeout(resolve, 1500));

          setIsSubmitting(false);
          setSubmitted(true);
     };

     const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
          setFormData((prev) => ({
               ...prev,
               [e.target.name]: e.target.value,
          }));
     };

     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Page Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                   Contact Us
                              </h1>
                              <p className="text-white/80">
                                   Get in touch with our team for personalized assistance
                              </p>
                         </div>
                    </div>

                    <div className="container py-12">
                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                              {/* Contact Form */}
                              <div className="bg-white rounded-xl shadow-sm p-8">
                                   <h2 className="font-heading text-2xl font-semibold text-[var(--text-primary)] mb-2">
                                        Send us a Message
                                   </h2>
                                   <p className="text-[var(--text-muted)] mb-6">
                                        Fill out the form below and we'll get back to you within 24 hours.
                                   </p>

                                   {submitted ? (
                                        <div className="text-center py-8">
                                             <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--success)]/10 flex items-center justify-center">
                                                  <svg className="w-8 h-8 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                  </svg>
                                             </div>
                                             <h3 className="font-heading text-xl font-semibold text-[var(--text-primary)] mb-2">
                                                  Message Sent Successfully!
                                             </h3>
                                             <p className="text-[var(--text-muted)] mb-6">
                                                  Thank you for contacting us. We'll respond to your inquiry soon.
                                             </p>
                                             <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
                                        </div>
                                   ) : (
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Input
                                                       label="Full Name"
                                                       name="name"
                                                       placeholder="John Doe"
                                                       value={formData.name}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                                  <Input
                                                       label="Email Address"
                                                       name="email"
                                                       type="email"
                                                       placeholder="john@example.com"
                                                       value={formData.email}
                                                       onChange={handleChange}
                                                       required
                                                  />
                                             </div>

                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <Input
                                                       label="Phone Number"
                                                       name="phone"
                                                       type="tel"
                                                       placeholder="+1 (555) 000-0000"
                                                       value={formData.phone}
                                                       onChange={handleChange}
                                                  />
                                                  <Select
                                                       label="Subject"
                                                       name="subject"
                                                       value={formData.subject}
                                                       onChange={handleChange}
                                                       options={[
                                                            { value: "", label: "Select a subject" },
                                                            { value: "general", label: "General Inquiry" },
                                                            { value: "buying", label: "Buying a Property" },
                                                            { value: "selling", label: "Selling a Property" },
                                                            { value: "renting", label: "Renting a Property" },
                                                            { value: "agent", label: "Become an Agent" },
                                                            { value: "support", label: "Technical Support" },
                                                       ]}
                                                  />
                                             </div>

                                             <Textarea
                                                  label="Message"
                                                  name="message"
                                                  placeholder="How can we help you?"
                                                  value={formData.message}
                                                  onChange={handleChange}
                                                  rows={5}
                                                  required
                                             />

                                             <Button type="submit" className="w-full" isLoading={isSubmitting}>
                                                  Send Message
                                             </Button>
                                        </form>
                                   )}
                              </div>

                              {/* Contact Information */}
                              <div className="space-y-6">
                                   {/* Contact Cards */}
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="bg-white rounded-xl shadow-sm p-6">
                                             <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                                  <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                  </svg>
                                             </div>
                                             <h3 className="font-semibold text-[var(--text-primary)] mb-1">Phone</h3>
                                             <p className="text-[var(--text-muted)]">+1 (212) 555-0100</p>
                                             <p className="text-sm text-[var(--text-muted)] mt-1">Mon-Fri, 9am-6pm EST</p>
                                        </div>

                                        <div className="bg-white rounded-xl shadow-sm p-6">
                                             <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                                  <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                  </svg>
                                             </div>
                                             <h3 className="font-semibold text-[var(--text-primary)] mb-1">Email</h3>
                                             <p className="text-[var(--text-muted)]">contact@luxuryestates.com</p>
                                             <p className="text-sm text-[var(--text-muted)] mt-1">We reply within 24 hours</p>
                                        </div>
                                   </div>

                                   {/* Office Location */}
                                   <div className="bg-white rounded-xl shadow-sm p-6">
                                        <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                             <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                             </svg>
                                        </div>
                                        <h3 className="font-semibold text-[var(--text-primary)] mb-1">Main Office</h3>
                                        <p className="text-[var(--text-muted)]">123 Park Avenue</p>
                                        <p className="text-[var(--text-muted)]">New York, NY 10022</p>
                                        <p className="text-[var(--text-muted)]">United States</p>
                                   </div>

                                   {/* Branch Offices */}
                                   <div className="bg-white rounded-xl shadow-sm p-6">
                                        <h3 className="font-semibold text-[var(--text-primary)] mb-4">Branch Offices</h3>
                                        <div className="space-y-4">
                                             <div>
                                                  <p className="font-medium text-[var(--text-primary)]">Los Angeles</p>
                                                  <p className="text-sm text-[var(--text-muted)]">456 Beverly Hills Blvd, CA 90210</p>
                                                  <p className="text-sm text-[var(--text-muted)]">+1 (310) 555-0200</p>
                                             </div>
                                             <div>
                                                  <p className="font-medium text-[var(--text-primary)]">Miami</p>
                                                  <p className="text-sm text-[var(--text-muted)]">789 Brickell Ave, FL 33131</p>
                                                  <p className="text-sm text-[var(--text-muted)]">+1 (305) 555-0300</p>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     );
}
