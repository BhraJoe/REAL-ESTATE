"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(
     () => import("react-leaflet").then((mod) => mod.MapContainer),
     { ssr: false }
);
const TileLayer = dynamic(
     () => import("react-leaflet").then((mod) => mod.TileLayer),
     { ssr: false }
);
const Marker = dynamic(
     () => import("react-leaflet").then((mod) => mod.Marker),
     { ssr: false }
);
const Popup = dynamic(
     () => import("react-leaflet").then((mod) => mod.Popup),
     { ssr: false }
);

// Import leaflet CSS
import "leaflet/dist/leaflet.css";

// Fix for default marker icons - define lazily on client
let icon: any = null;

interface PropertyMapProps {
     street: string;
     city: string;
     state: string;
     zipCode: string;
     lat: number;
     lng: number;
     propertyTitle: string;
}

export function PropertyMap({
     street,
     city,
     state,
     zipCode,
     lat,
     lng,
     propertyTitle,
}: PropertyMapProps) {
     const [isMounted, setIsMounted] = useState(false);
     const [leafletModule, setLeafletModule] = useState<any>(null);
     const position: [number, number] = [lat, lng];

     useEffect(() => {
          setIsMounted(true);
          // Dynamically import leaflet on client side
          import("leaflet").then((L) => {
               icon = L.icon({
                    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
                    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
                    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                    shadowSize: [41, 41],
               });
               setLeafletModule(L);
          });
     }, []);

     if (!isMounted) {
          return (
               <div className="h-[300px] w-full rounded-lg bg-[var(--neutral-200)] flex items-center justify-center">
                    <p className="text-[var(--text-muted)]">Loading map...</p>
               </div>
          );
     }

     return (
          <div className="h-[300px] w-full rounded-lg overflow-hidden">
               <MapContainer
                    center={position}
                    zoom={15}
                    style={{ height: "100%", width: "100%" }}
                    scrollWheelZoom={false}
               >
                    <TileLayer
                         attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={position} icon={icon}>
                         <Popup>
                              <div className="text-sm">
                                   <strong>{propertyTitle}</strong>
                                   <br />
                                   {street}
                                   <br />
                                   {city}, {state} {zipCode}
                              </div>
                         </Popup>
                    </Marker>
               </MapContainer>
          </div>
     );
}
