/*
  FavoriteButton.jsx — heart button: adds/removes a favorite.
*/
import { useFavorites } from "../context/FavoritesContext.jsx";

/* Favorite heart button — type: product | landmark */
export default function FavoriteButton({ type, id, className = "" }) {
  const { toggleProduct, toggleLandmark, isProductFav, isLandmarkFav } = useFavorites();
  const active = type === "product" ? isProductFav(id) : isLandmarkFav(id);
  return (
    <button
      type="button"
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={active}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        type === "product" ? toggleProduct(id) : toggleLandmark(id);
      }}
      className={`w-9 h-9 rounded-full flex items-center justify-center shadow-card transition cursor-pointer ${active ? "bg-terra text-cream" : "bg-white/90 text-terra hover:bg-white"} ${className}`}
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}
