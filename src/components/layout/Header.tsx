"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";

const navigation = [
     { name: "Home", href: "/" },
     { name: "Properties", href: "/properties" },
     { name: "Agents", href: "/agents" },
     { name: "About", href: "/about" },
     { name: "Contact", href: "/contact" },
     { name: "List Property", href: "/list-property" },
];

export function Header() {
     const [isScrolled, setIsScrolled] = useState(false);
     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
     const pathname = usePathname();
     const isHomePage = pathname === "/";

     useEffect(() => {
          const handleScroll = () => {
               setIsScrolled(window.scrollY > 20);
          };

          window.addEventListener("scroll", handleScroll);
          return () => window.removeEventListener("scroll", handleScroll);
     }, []);

     return (
          <header
               className={`
        fixed top-0 left-0 right-0 z-[100]
        transition-all duration-300
        ${isHomePage && !isScrolled
                         ? "bg-transparent py-5"
                         : "bg-white/95 backdrop-blur-md shadow-md py-3"
                    }
      `}
          >
               <div className="container">
                    <nav className="flex items-center justify-between">
                         {/* Logo */}
                         <Link href="/" className="flex items-center gap-2 group z-[101]">
                              <div className="w-10 h-10 rounded-lg bg-[var(--primary)] flex items-center justify-center">
                                   <span className="text-white font-bold text-xl">L</span>
                              </div>
                              <div className="flex flex-col">
                                   <span className={`font-bold text-xl transition-colors ${isScrolled || !isHomePage ? "text-[var(--primary)]" : "text-white"}`}>
                                        Luxury Estates
                                   </span>
                                   <span className={`text-xs tracking-wider uppercase ${isScrolled || !isHomePage ? "text-gray-500" : "text-white/80"}`}>
                                        Premium Real Estate
                                   </span>
                              </div>
                         </Link>

                         {/* Desktop Navigation */}
                         <div className="hidden lg:flex items-center gap-6 z-[101]">
                              {navigation.map((item) => (
                                   <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`
                  font-medium transition-colors relative
                  after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 
                  after:bg-[#c9a227] after:transition-all after:duration-300
                  hover:after:w-full
                  ${isScrolled || !isHomePage
                                                  ? "text-gray-800 hover:text-[var(--primary)]"
                                                  : "text-white hover:text-white"
                                             }
                `}
                                   >
                                        {item.name}
                                   </Link>
                              ))}
                         </div>

                         {/* CTA Button */}
                         <div className="hidden lg:block z-[101]">
                              <Link href="/properties">
                                   <Button variant={isScrolled || !isHomePage ? "primary" : "secondary"}>
                                        Find Your Dream Home
                                   </Button>
                              </Link>
                         </div>

                         {/* Mobile Menu Button */}
                         <button
                              className="lg:hidden p-2 z-[101]"
                              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                              aria-label="Toggle menu"
                         >
                              <svg
                                   className={`w-6 h-6 ${isScrolled || !isHomePage ? "text-gray-800" : "text-white"}`}
                                   fill="none"
                                   stroke="currentColor"
                                   viewBox="0 0 24 24"
                              >
                                   {isMobileMenuOpen ? (
                                        <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M6 18L18 6M6 6l12 12"
                                        />
                                   ) : (
                                        <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M4 6h16M4 12h16M4 18h16"
                                        />
                                   )}
                              </svg>
                         </button>
                    </nav>

                    {/* Mobile Menu */}
                    {isMobileMenuOpen && (
                         <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl animate-fade-in z-[99]">
                              <div className="container py-4 flex flex-col gap-4">
                                   {navigation.map((item) => (
                                        <Link
                                             key={item.name}
                                             href={item.href}
                                             className="text-gray-800 font-medium py-2 border-b border-gray-200"
                                             onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                             {item.name}
                                        </Link>
                                   ))}
                                   <Link href="/properties" className="mt-2">
                                        <Button className="w-full">Find Your Dream Home</Button>
                                   </Link>
                              </div>
                         </div>
                    )}
               </div>
          </header>
     );
}
