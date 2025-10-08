import React, { useEffect, useState } from "react";
import { loadFavorites, toggleFavorite } from "../utils/localStorage";
import { FiX, FiHeart } from "react-icons/fi";

export default function PhotoModal({ photo, onClose }) {
  const [isFav, setIsFav] = useState(loadFavorites().includes(photo.id));

  const fallbackUrl =
    "https://fastly.picsum.photos/id/13/2500/1667.jpg?hmac=SoX9UoHhN8HyklRA4A3vcCWJMVtiBXUg0W4ljWTor7s";

  useEffect(() => {
    function handler() {
      setIsFav(loadFavorites().includes(photo.id));
    }
    window.addEventListener("favoritesChanged", handler);
    return () => window.removeEventListener("favoritesChanged", handler);
  }, [photo.id]);

  function handleFav() {
    toggleFavorite(photo.id);
    setIsFav(!isFav);
  }

  return (
    <div className="fixed inset-0 z-50 !m-0 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full mx-4 p-6 z-10 animate-scaleIn">
        {/* Close button */}
        <button
  className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 rounded-full p-2 shadow-md transition"
  onClick={onClose}
>
  <FiX size={20} />
</button>


        {/* Image */}
        <div className="mb-6">
          <img
            src={photo.url || fallbackUrl}
            alt={photo.title}
            loading="lazy"
            className="w-full h-auto rounded-xl shadow-md"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackUrl;
            }}
          />
        </div>

        {/* Info below image */}
        <div className="text-center">
          <h4 className="text-lg font-semibold mb-1">{photo.title}</h4>
          <p className="text-sm text-gray-600 mb-4">Photo ID: {photo.id}</p>

          <button
            onClick={handleFav}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full shadow-md transition 
              ${
                isFav
                  ? "bg-purple-500 text-white hover:bg-purple-600"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            <FiHeart
              className={isFav ? "fill-current text-white" : "text-gray-500"}
            />
            {isFav ? "Remove from Favorites" : "Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}
