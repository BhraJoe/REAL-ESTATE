import React from "react";
import { Header, Footer } from "@/components/layout";
import { Button, Card, CardContent } from "@/components/ui";

export default function AboutPage() {
     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Page Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                   About Luxury Estates
                              </h1>
                              <p className="text-white/80">
                                   Your trusted partner in premium real estate
                              </p>
                         </div>
                    </div>

                    {/* Story Section */}
                    <section className="py-16 bg-white">
                         <div className="container">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                   <div>
                                        <span className="inline-block px-4 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary-dark)] font-medium text-sm rounded-full mb-4">
                                             Our Story
                                        </span>
                                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">
                                             Redefining Luxury Real Estate Since 2010
                                        </h2>
                                        <div className="space-y-4 text-[var(--text-secondary)]">
                                             <p>
                                                  Founded in 2010, Luxury Estates has established itself as the premier destination for discerning buyers seeking exceptional properties in the world's most coveted locations.
                                             </p>
                                             <p>
                                                  Our commitment to excellence, integrity, and personalized service has earned us a reputation as the go-to agency for luxury real estate transactions. We believe that finding the perfect home is more than just a transaction—it's a life-changing experience.
                                             </p>
                                             <p>
                                                  With a team of over 500 experienced agents across multiple offices, we have successfully closed billions of dollars in luxury property sales, helping clients find their dream homes from Manhattan penthouses to Malibu beach estates.
                                             </p>
                                        </div>
                                        <div className="mt-8">
                                             <Button>Learn More About Our Services</Button>
                                        </div>
                                   </div>
                                   <div className="relative">
                                        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--neutral-200)]">
                                             <div
                                                  className="w-full h-full bg-cover bg-center"
                                                  style={{
                                                       backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80')`,
                                                  }}
                                             />
                                        </div>
                                        {/* Floating Stats Card */}
                                        <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                                             <div className="grid grid-cols-2 gap-6">
                                                  <div className="text-center">
                                                       <p className="text-3xl font-bold text-[var(--primary)]">$5B+</p>
                                                       <p className="text-sm text-[var(--text-muted)]">Property Value</p>
                                                  </div>
                                                  <div className="text-center">
                                                       <p className="text-3xl font-bold text-[var(--primary)]">3,500+</p>
                                                       <p className="text-sm text-[var(--text-muted)]">Properties Sold</p>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Mission & Values */}
                    <section className="py-16 bg-[var(--neutral-50)]">
                         <div className="container">
                              <div className="text-center mb-12">
                                   <span className="inline-block px-4 py-1.5 bg-[var(--primary)]/10 text-[var(--primary)] font-medium text-sm rounded-full mb-4">
                                        Our Values
                                   </span>
                                   <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                                        What Drives Us
                                   </h2>
                                   <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                                        Our core values guide every interaction and decision we make
                                   </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                   <Card padding="lg">
                                        <div className="w-14 h-14 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                             <svg className="w-7 h-7 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                             </svg>
                                        </div>
                                        <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-2">
                                             Integrity
                                        </h3>
                                        <p className="text-[var(--text-secondary)] text-sm">
                                             We conduct every transaction with the highest ethical standards and transparency
                                        </p>
                                   </Card>

                                   <Card padding="lg">
                                        <div className="w-14 h-14 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                             <svg className="w-7 h-7 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                             </svg>
                                        </div>
                                        <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-2">
                                             Client Focus
                                        </h3>
                                        <p className="text-[var(--text-secondary)] text-sm">
                                             Our clients' needs and goals are at the center of everything we do
                                        </p>
                                   </Card>

                                   <Card padding="lg">
                                        <div className="w-14 h-14 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                             <svg className="w-7 h-7 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                             </svg>
                                        </div>
                                        <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-2">
                                             Innovation
                                        </h3>
                                        <p className="text-[var(--text-secondary)] text-sm">
                                             We leverage cutting-edge technology to enhance the property search experience
                                        </p>
                                   </Card>

                                   <Card padding="lg">
                                        <div className="w-14 h-14 rounded-full bg-[var(--primary)]/10 flex items-center justify-center mb-4">
                                             <svg className="w-7 h-7 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                             </svg>
                                        </div>
                                        <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-2">
                                             Excellence
                                        </h3>
                                        <p className="text-[var(--text-secondary)] text-sm">
                                             We strive for excellence in every aspect of our service delivery
                                        </p>
                                   </Card>
                              </div>
                         </div>
                    </section>

                    {/* Stats Section */}
                    <section className="py-16 bg-[var(--primary)]">
                         <div className="container">
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                                   <div>
                                        <p className="text-4xl md:text-5xl font-bold text-white mb-2">15+</p>
                                        <p className="text-white/80">Years of Experience</p>
                                   </div>
                                   <div>
                                        <p className="text-4xl md:text-5xl font-bold text-white mb-2">500+</p>
                                        <p className="text-white/80">Expert Agents</p>
                                   </div>
                                   <div>
                                        <p className="text-4xl md:text-5xl font-bold text-white mb-2">10K+</p>
                                        <p className="text-white/80">Happy Clients</p>
                                   </div>
                                   <div>
                                        <p className="text-4xl md:text-5xl font-bold text-white mb-2">50+</p>
                                        <p className="text-white/80">Global Locations</p>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Team Section */}
                    <section className="py-16 bg-white">
                         <div className="container">
                              <div className="text-center mb-12">
                                   <span className="inline-block px-4 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary-dark)] font-medium text-sm rounded-full mb-4">
                                        Leadership
                                   </span>
                                   <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                                        Meet Our Leadership Team
                                   </h2>
                                   <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
                                        Industry veterans dedicated to your success
                                   </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                   {[
                                        { name: "Robert Sterling", title: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
                                        { name: "Elizabeth Chen", title: "Chief Operating Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
                                        { name: "Michael Thompson", title: "Head of Sales", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
                                        { name: "Sarah Williams", title: "Director of Marketing", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
                                   ].map((member) => (
                                        <div key={member.name} className="text-center">
                                             <div className="aspect-[3/4] rounded-xl overflow-hidden mb-4 bg-[var(--neutral-200)]">
                                                  <div
                                                       className="w-full h-full bg-cover bg-center"
                                                       style={{ backgroundImage: `url('${member.image}')` }}
                                                  />
                                             </div>
                                             <h3 className="font-semibold text-[var(--text-primary)]">{member.name}</h3>
                                             <p className="text-sm text-[var(--text-muted)]">{member.title}</p>
                                        </div>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-16 bg-[var(--neutral-50)]">
                         <div className="container text-center">
                              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                                   Ready to Work With Us?
                              </h2>
                              <p className="text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
                                   Let our team of experts help you find your dream property
                              </p>
                              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                   <a href="/properties">
                                        <Button>Browse Properties</Button>
                                   </a>
                                   <a href="/contact">
                                        <Button variant="outline">Contact Us</Button>
                                   </a>
                              </div>
                         </div>
                    </section>
               </main>
               <Footer />
          </>
     );
}
