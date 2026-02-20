import React from "react";
import Link from "next/link";

const footerLinks = {
     properties: [
          { name: "Buy", href: "/properties?type=sale" },
          { name: "Rent", href: "/properties?type=rent" },
          { name: "New Listings", href: "/properties?sort=date" },
          { name: "Featured", href: "/properties?featured=true" },
          { name: "Open Houses", href: "/open-houses" },
     ],
     company: [
          { name: "About Us", href: "/about" },
          { name: "Our Team", href: "/agents" },
          { name: "Careers", href: "/careers" },
          { name: "Press", href: "/press" },
          { name: "Contact", href: "/contact" },
     ],
     resources: [
          { name: "Blog", href: "/blog" },
          { name: "Market Reports", href: "/reports" },
          { name: "Mortgage Calculator", href: "/calculator" },
          { name: "Home Buying Guide", href: "/guides/buying" },
          { name: "Selling Guide", href: "/guides/selling" },
     ],
     legal: [
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms of Service", href: "/terms" },
          { name: "Cookie Policy", href: "/cookies" },
          { name: "Accessibility", href: "/accessibility" },
     ],
};

const socialLinks = [
     { name: "Facebook", icon: "facebook", href: "#" },
     { name: "Twitter", icon: "twitter", href: "#" },
     { name: "Instagram", icon: "instagram", href: "#" },
     { name: "LinkedIn", icon: "linkedin", href: "#" },
     { name: "YouTube", icon: "youtube", href: "#" },
];

export function Footer() {
     return (
          <footer className="bg-[var(--primary-dark)] text-white">
               {/* Main Footer */}
               <div className="container py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
                         {/* Brand Column */}
                         <div className="lg:col-span-2">
                              <Link href="/" className="flex items-center gap-3 mb-6">
                                   <div className="w-12 h-12 rounded-lg bg-[var(--secondary)] flex items-center justify-center">
                                        <span className="text-[var(--text-primary)] font-bold text-xl">L</span>
                                   </div>
                                   <div>
                                        <span className="font-heading font-bold text-xl text-white">
                                             Luxury Estates
                                        </span>
                                        <p className="text-xs text-white/60 tracking-wider uppercase">
                                             Premium Real Estate
                                        </p>
                                   </div>
                              </Link>
                              <p className="text-white/70 mb-6 max-w-sm">
                                   Your trusted partner in finding luxury properties. We connect discerning buyers with exceptional homes across the globe.
                              </p>

                              {/* Contact Info */}
                              <div className="space-y-3">
                                   <div className="flex items-center gap-3 text-white/70">
                                        <svg className="w-5 h-5 text-[var(--secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>123 Park Avenue, New York, NY 10022</span>
                                   </div>
                                   <div className="flex items-center gap-3 text-white/70">
                                        <svg className="w-5 h-5 text-[var(--secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <span>+1 (212) 555-0100</span>
                                   </div>
                                   <div className="flex items-center gap-3 text-white/70">
                                        <svg className="w-5 h-5 text-[var(--secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <span>contact@luxuryestates.com</span>
                                   </div>
                              </div>
                         </div>

                         {/* Properties */}
                         <div>
                              <h3 className="font-semibold text-lg mb-4 text-white">Properties</h3>
                              <ul className="space-y-3">
                                   {footerLinks.properties.map((link) => (
                                        <li key={link.name}>
                                             <Link href={link.href} className="text-white/70 hover:text-[var(--secondary)] transition-colors">
                                                  {link.name}
                                             </Link>
                                        </li>
                                   ))}
                              </ul>
                         </div>

                         {/* Company */}
                         <div>
                              <h3 className="font-semibold text-lg mb-4 text-white">Company</h3>
                              <ul className="space-y-3">
                                   {footerLinks.company.map((link) => (
                                        <li key={link.name}>
                                             <Link href={link.href} className="text-white/70 hover:text-[var(--secondary)] transition-colors">
                                                  {link.name}
                                             </Link>
                                        </li>
                                   ))}
                              </ul>
                         </div>

                         {/* Resources */}
                         <div>
                              <h3 className="font-semibold text-lg mb-4 text-white">Resources</h3>
                              <ul className="space-y-3">
                                   {footerLinks.resources.map((link) => (
                                        <li key={link.name}>
                                             <Link href={link.href} className="text-white/70 hover:text-[var(--secondary)] transition-colors">
                                                  {link.name}
                                             </Link>
                                        </li>
                                   ))}
                              </ul>
                         </div>

                         {/* Newsletter */}
                         <div className="lg:col-span-1">
                              <h3 className="font-semibold text-lg mb-4 text-white">Stay Updated</h3>
                              <p className="text-white/70 mb-4 text-sm">
                                   Subscribe to get the latest listings and market insights.
                              </p>
                              <form className="flex flex-col gap-3">
                                   <input
                                        type="email"
                                        placeholder="Your email"
                                        className="px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-[var(--secondary)]"
                                   />
                                   <button
                                        type="submit"
                                        className="px-4 py-2.5 bg-[var(--secondary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--secondary-light)] transition-colors"
                                   >
                                        Subscribe
                                   </button>
                              </form>
                         </div>
                    </div>
               </div>

               {/* Bottom Bar */}
               <div className="border-t border-white/10">
                    <div className="container py-6">
                         <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                              <p className="text-white/60 text-sm">
                                   © {new Date().getFullYear()} Luxury Estates. All rights reserved.
                              </p>

                              {/* Social Links */}
                              <div className="flex items-center gap-4">
                                   {socialLinks.map((social) => (
                                        <a
                                             key={social.name}
                                             href={social.href}
                                             className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[var(--secondary)] hover:text-[var(--text-primary)] transition-all"
                                             aria-label={social.name}
                                        >
                                             {social.icon === "facebook" && (
                                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                       <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                                  </svg>
                                             )}
                                             {social.icon === "twitter" && (
                                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                       <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                                  </svg>
                                             )}
                                             {social.icon === "instagram" && (
                                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                       <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                                                  </svg>
                                             )}
                                             {social.icon === "linkedin" && (
                                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                       <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                                  </svg>
                                             )}
                                             {social.icon === "youtube" && (
                                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                       <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                                  </svg>
                                             )}
                                        </a>
                                   ))}
                              </div>

                              {/* Legal Links */}
                              <div className="flex items-center gap-6 text-sm">
                                   {footerLinks.legal.map((link) => (
                                        <Link key={link.name} href={link.href} className="text-white/60 hover:text-white transition-colors">
                                             {link.name}
                                        </Link>
                                   ))}
                              </div>
                         </div>
                    </div>
               </div>
          </footer>
     );
}
