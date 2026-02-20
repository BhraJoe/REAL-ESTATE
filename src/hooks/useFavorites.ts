"use client";

import { useState, useEffect, useCallback } from "react";

export function useFavorites() {
     const [favorites, setFavorites] = useState<string[]>([]);
     const [isLoaded, setIsLoaded] = useState(false);

     // Load favorites from localStorage on mount
     useEffect(() => {
          const stored = localStorage.getItem("favoriteProperties");
          if (stored) {
               try {
                    setFavorites(JSON.parse(stored));
               } catch (e) {
                    console.error("Failed to parse favorites:", e);
               }
          }
          setIsLoaded(true);
     }, []);

     // Save favorites to localStorage whenever they change
     useEffect(() => {
          if (isLoaded) {
               localStorage.setItem("favoriteProperties", JSON.stringify(favorites));
          }
     }, [favorites, isLoaded]);

     const addFavorite = useCallback((propertyId: string) => {
          setFavorites((prev) => {
               if (prev.includes(propertyId)) return prev;
               return [...prev, propertyId];
          });
     }, []);

     const removeFavorite = useCallback((propertyId: string) => {
          setFavorites((prev) => prev.filter((id) => id !== propertyId));
     }, []);

     const toggleFavorite = useCallback((propertyId: string) => {
          setFavorites((prev) => {
               if (prev.includes(propertyId)) {
                    return prev.filter((id) => id !== propertyId);
               }
               return [...prev, propertyId];
          });
     }, []);

     const isFavorite = useCallback(
          (propertyId: string) => favorites.includes(propertyId),
          [favorites]
     );

     const clearFavorites = useCallback(() => {
          setFavorites([]);
     }, []);

     return {
          favorites,
          addFavorite,
          removeFavorite,
          toggleFavorite,
          isFavorite,
          clearFavorites,
          count: favorites.length,
     };
}
