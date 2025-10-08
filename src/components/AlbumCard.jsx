import React from "react";

export default function AlbumCard({ album, user, onOpen }) {
  const fallbackUrl =
    "https://fastly.picsum.photos/id/10/2500/1667.jpg?hmac=J04WWC_ebchx3WwzbM-Z4_KC_LeLBWr5LZMaAkWkF68";

  // Example: dynamic image from album object
  const imageUrl = album.imageUrl || fallbackUrl;

  return (
    <div
      className="relative rounded-xl shadow-md overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
      onClick={onOpen}
    >
      {/* Album Cover */}
      <img
        src={imageUrl}
        alt={album.title}
        className="w-full h-60 object-cover"
        onError={(e) => {
          e.target.onerror = null; // prevent infinite loop
          e.target.src = fallbackUrl;
        }}
      />

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-25 transition duration-300 flex flex-col justify-end p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-white font-medium">{album.title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
