import React, { useState, useEffect } from "react";
import { loadFavorites, toggleFavorite } from "../utils/localStorage";
import { FiHeart } from "react-icons/fi";

export default function PhotoCard({ photo, onOpen }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = loadFavorites();
    setIsFav(favs.includes(photo.id));
  }, [photo.id]);

  function handleFav(e) {
    e.stopPropagation();
    toggleFavorite(photo.id);
    const favs = loadFavorites();
    setIsFav(favs.includes(photo.id));
    window.dispatchEvent(new CustomEvent("favoritesChanged"));
  }

  const imageUrl =
    photo.thumbnailUrl ||
    "https://fastly.picsum.photos/id/11/2500/1667.jpg?hmac=xxjFJtAPgshYkysU_aqx2sZir-kIOjNR9vx0te7GycQ";

  return (
    <div
      className="relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer group transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
      onClick={onOpen}
    >
      {/* Image */}
      <img
        src={imageUrl}
        alt={photo.title}
        className="w-full h-60 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "https://fastly.picsum.photos/id/11/2500/1667.jpg?hmac=xxjFJtAPgshYkysU_aqx2sZir-kIOjNR9vx0te7GycQ";
        }}
      />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-25 transition duration-300 flex flex-col justify-between p-0">
        {/* Favorite icon */}
        <button
          onClick={handleFav}
          className={`self-end p-2 m-2 rounded-full transition-all duration-300 ${
            isFav
              ? "bg-purple-500 text-white shadow-md"
              : "bg-white text-gray-700 shadow-sm hover:bg-gray-100"
          }`}
        >
          <FiHeart />
        </button>

        {/* Photo title */}
        <div className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-50 rounded px-3 py-2">
          {photo.title}
        </div>
      </div>
    </div>
  );
}
