import React from "react";
import AlbumCard from "./AlbumCard";
import { useNavigate } from "react-router-dom";

export default function AlbumList({ albums, users, filterUserId }) {
  const navigate = useNavigate();

  // Filter albums by user if filterUserId is provided
  const filtered = filterUserId
    ? albums.filter((a) => String(a.userId) === String(filterUserId))
    : albums;

  return (
    <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
      {filtered.length > 0 ? (
        filtered.map((album, index) => {
          const user = users.find((u) => u.id === album.userId);
          return (
            <div
              key={album.id}
              className="mb-4 break-inside-avoid opacity-0 animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }} // stagger animation
            >
              <AlbumCard
                album={album}
                user={user}
                onOpen={() => navigate(`/albums/${album.id}`)}
              />
            </div>
          );
        })
      ) : (
        <p className="text-center text-gray-500 col-span-full">No albums found.</p>
      )}
    </div>
  );
}
