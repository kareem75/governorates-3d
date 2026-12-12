/*
  FavoritesContext.jsx — shared favorites across pages, persisted in the browser.
*/
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);
const STORAGE_KEY = "hekaya-favorites";

// Favorites: products and landmarks stored in localStorage
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : { products: [], landmarks: [] };
    } catch {
      return { products: [], landmarks: [] };
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); } catch { /* ignore */ }
  }, [favorites]);

  const toggleProduct = (id) =>
    setFavorites((f) => ({
      ...f,
      products: f.products.includes(id) ? f.products.filter((x) => x !== id) : [...f.products, id],
    }));

  const toggleLandmark = (key) =>
    setFavorites((f) => ({
      ...f,
      landmarks: f.landmarks.includes(key) ? f.landmarks.filter((x) => x !== key) : [...f.landmarks, key],
    }));

  const isProductFav = (id) => favorites.products.includes(id);
  const isLandmarkFav = (key) => favorites.landmarks.includes(key);
  const count = favorites.products.length + favorites.landmarks.length;

  return (
    <FavoritesContext.Provider value={{ favorites, toggleProduct, toggleLandmark, isProductFav, isLandmarkFav, count }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
