import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Button, Card, Badge } from "@/components/ui";
import { agents } from "@/data/mockData";

export default function AgentsPage() {
     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Page Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                   Our Agents
                              </h1>
                              <p className="text-white/80">
                                   Meet our team of experienced real estate professionals
                              </p>
                         </div>
                    </div>

                    <div className="container py-12">
                         {/* Intro Section */}
                         <div className="text-center max-w-3xl mx-auto mb-12">
                              <span className="inline-block px-4 py-1.5 bg-[var(--secondary)]/10 text-[var(--secondary-dark)] font-medium text-sm rounded-full mb-4">
                                   Expert Guidance
                              </span>
                              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                                   Work With the Best
                              </h2>
                              <p className="text-[var(--text-secondary)]">
                                   Our agents are industry experts with deep knowledge of luxury markets.
                                   They provide personalized service to help you find the perfect property.
                              </p>
                         </div>

                         {/* Agents Grid */}
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                              {agents.map((agent) => (
                                   <Card key={agent.id} padding="none" className="overflow-hidden">
                                        {/* Agent Photo */}
                                        <div className="aspect-square relative bg-[var(--neutral-200)]">
                                             <Image
                                                  src={agent.photo}
                                                  alt={agent.name}
                                                  fill
                                                  className="object-cover"
                                             />
                                        </div>

                                        {/* Agent Info */}
                                        <div className="p-5">
                                             <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)] mb-1">
                                                  {agent.name}
                                             </h3>
                                             <p className="text-sm text-[var(--text-muted)] mb-3">
                                                  {agent.title}
                                             </p>

                                             {/* Rating */}
                                             <div className="flex items-center gap-2 mb-3">
                                                  <div className="flex items-center gap-1">
                                                       {[...Array(5)].map((_, i) => (
                                                            <svg
                                                                 key={i}
                                                                 className={`w-4 h-4 ${i < Math.floor(agent.rating)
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
                                                  <span className="text-sm font-medium text-[var(--text-primary)]">
                                                       {agent.rating}
                                                  </span>
                                                  <span className="text-sm text-[var(--text-muted)]">
                                                       ({agent.reviewCount} reviews)
                                                  </span>
                                             </div>

                                             {/* Stats */}
                                             <div className="flex items-center justify-between text-sm mb-4">
                                                  <span className="text-[var(--text-secondary)]">
                                                       <span className="font-semibold text-[var(--text-primary)]">{agent.properties}</span> listings
                                                  </span>
                                                  <span className="text-[var(--text-secondary)]">
                                                       <span className="font-semibold text-[var(--text-primary)]">{agent.experience}</span> years exp.
                                                  </span>
                                             </div>

                                             {/* Specialties */}
                                             <div className="flex flex-wrap gap-1.5 mb-4">
                                                  {agent.specialties.slice(0, 2).map((specialty) => (
                                                       <Badge key={specialty} variant="primary" size="sm">
                                                            {specialty}
                                                       </Badge>
                                                  ))}
                                             </div>

                                             {/* Contact Button */}
                                             <Link href={`/agents/${agent.slug}`} className="block">
                                                  <Button variant="outline" className="w-full">
                                                       View Profile
                                                  </Button>
                                             </Link>
                                        </div>
                                   </Card>
                              ))}
                         </div>

                         {/* CTA Section */}
                         <div className="mt-16 bg-[var(--primary-dark)] rounded-2xl p-8 md:p-12 text-center">
                              <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
                                   Become a Luxury Estates Agent
                              </h2>
                              <p className="text-white/80 max-w-2xl mx-auto mb-6">
                                   Join our team of top performers and take your real estate career to the next level.
                                   We offer competitive commissions, training, and support.
                              </p>
                              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                   <a href="/contact">
                                        <Button className="bg-[var(--secondary)] text-[var(--text-primary)] hover:bg-[var(--secondary-light)]">
                                             Apply Now
                                        </Button>
                                   </a>
                                   <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[var(--primary)]">
                                        Learn More
                                   </Button>
                              </div>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     );
}
