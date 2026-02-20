import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Button, Card } from "@/components/ui";
import { agents } from "@/data/mockData";

interface AgentPageProps {
     params: Promise<{
          slug: string;
     }>;
}

export async function generateStaticParams() {
     return agents.map((agent) => ({
          slug: agent.slug,
     }));
}

export default async function AgentPage({ params }: AgentPageProps) {
     const { slug } = await params;
     const agent = agents.find((a) => a.slug === slug);

     if (!agent) {
          notFound();
     }

     return (
          <>
               <Header />
               <main className="min-h-screen bg-[var(--neutral-50)] pt-24">
                    {/* Agent Header */}
                    <div className="bg-[var(--primary)] py-12">
                         <div className="container">
                              <div className="flex flex-col md:flex-row items-center gap-8">
                                   {/* Agent Photo */}
                                   <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white/30 shrink-0">
                                        <Image
                                             src={agent.photo}
                                             alt={agent.name}
                                             fill
                                             className="object-cover"
                                        />
                                   </div>

                                   {/* Agent Info */}
                                   <div className="text-center md:text-left">
                                        <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                             {agent.name}
                                        </h1>
                                        <p className="text-[var(--secondary)] text-lg mb-2">
                                             {agent.title}
                                        </p>
                                        <p className="text-white/80 mb-4">
                                             {agent.agency.name}
                                        </p>
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                             <div className="bg-white/10 px-4 py-2 rounded-lg">
                                                  <span className="text-white/80 text-sm">Properties</span>
                                                  <p className="text-white font-bold text-xl">{agent.properties}</p>
                                             </div>
                                             <div className="bg-white/10 px-4 py-2 rounded-lg">
                                                  <span className="text-white/80 text-sm">Rating</span>
                                                  <p className="text-white font-bold text-xl">⭐ {agent.rating}</p>
                                             </div>
                                             <div className="bg-white/10 px-4 py-2 rounded-lg">
                                                  <span className="text-white/80 text-sm">Reviews</span>
                                                  <p className="text-white font-bold text-xl">{agent.reviewCount}</p>
                                             </div>
                                             <div className="bg-white/10 px-4 py-2 rounded-lg">
                                                  <span className="text-white/80 text-sm">Experience</span>
                                                  <p className="text-white font-bold text-xl">{agent.experience} yrs</p>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </div>
                    </div>

                    <div className="container py-12">
                         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                              {/* Main Content */}
                              <div className="lg:col-span-2 space-y-8">
                                   {/* About Section */}
                                   <section className="bg-white rounded-xl p-6 shadow-sm">
                                        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-4">
                                             About {agent.name}
                                        </h2>
                                        <p className="text-gray-600 leading-relaxed">{agent.bio}</p>
                                   </section>

                                   {/* Specialties */}
                                   <section className="bg-white rounded-xl p-6 shadow-sm">
                                        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-4">
                                             Specialties
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                             {agent.specialties.map((specialty) => (
                                                  <span
                                                       key={specialty}
                                                       className="px-4 py-2 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium"
                                                  >
                                                       {specialty}
                                                  </span>
                                             ))}
                                        </div>
                                   </section>

                                   {/* Languages */}
                                   <section className="bg-white rounded-xl p-6 shadow-sm">
                                        <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)] mb-4">
                                             Languages
                                        </h2>
                                        <div className="flex flex-wrap gap-2">
                                             {agent.languages.map((language) => (
                                                  <span
                                                       key={language}
                                                       className="px-4 py-2 bg-[var(--secondary)]/10 text-[var(--secondary-dark)] rounded-full text-sm font-medium"
                                                  >
                                                       {language}
                                                  </span>
                                             ))}
                                        </div>
                                   </section>
                              </div>

                              {/* Sidebar */}
                              <div className="space-y-6">
                                   {/* Contact Card */}
                                   <Card className="p-6 sticky top-24">
                                        <h3 className="font-heading text-xl font-bold text-[var(--text-primary)] mb-4">
                                             Contact {agent.name}
                                        </h3>
                                        <div className="space-y-4">
                                             <div className="flex items-center gap-3">
                                                  <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                  </svg>
                                                  <span className="text-gray-600">{agent.phone}</span>
                                             </div>
                                             <div className="flex items-center gap-3">
                                                  <svg className="w-5 h-5 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                  </svg>
                                                  <span className="text-gray-600">{agent.email}</span>
                                             </div>
                                        </div>
                                        <div className="mt-6 space-y-3">
                                             <Link href="/contact" className="block">
                                                  <Button className="w-full">Contact Agent</Button>
                                             </Link>
                                             <Button variant="outline" className="w-full">
                                                  Request Callback
                                             </Button>
                                        </div>
                                   </Card>

                                   {/* Agency Info */}
                                   <Card className="p-6">
                                        <h3 className="font-heading text-xl font-bold text-[var(--text-primary)] mb-4">
                                             Agency
                                        </h3>
                                        <div className="space-y-3">
                                             <p className="font-semibold text-[var(--primary)]">{agent.agency.name}</p>
                                             <p className="text-gray-600 text-sm">{agent.agency.description}</p>
                                             <p className="text-gray-500 text-sm">{agent.agency.address}</p>
                                             <Link href="/agents">
                                                  <Button variant="ghost" className="w-full mt-2">
                                                       View All Agents
                                                  </Button>
                                             </Link>
                                        </div>
                                   </Card>
                              </div>
                         </div>
                    </div>
               </main>
               <Footer />
          </>
     );
}
