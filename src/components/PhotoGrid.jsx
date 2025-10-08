import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPhotosByAlbum, fetchAlbumById, fetchUserById } from "../api";
import PhotoCard from "./PhotoCard";
import PhotoModal from "./PhotoModal";
import Pagination from "./Pagination";
import { FiArrowLeft } from "react-icons/fi";

export default function PhotoGrid() {
  const { albumId } = useParams();
  const [album, setAlbum] = useState(null);
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);

  const LIMIT = 12;

  useEffect(() => setPage(1), [albumId]);

  useEffect(() => {
    async function loadAlbum() {
      try {
        const a = await fetchAlbumById(albumId);
        setAlbum(a);
        const u = await fetchUserById(a.userId);
        setUser(u);
      } catch (err) {
        console.error("Failed to load album/user", err);
      }
    }
    loadAlbum();
  }, [albumId]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchPhotosByAlbum(albumId, page, LIMIT);
        if (!cancelled) {
          setPhotos(res.data);
          setTotal(res.total);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => (cancelled = true);
  }, [albumId, page]);

  return (
    <div className="space-y-6">
<Link
  to="/"
  className="inline-flex items-center gap-2 px-3 py-2 bg-white/70 backdrop-blur-md border border-gray-200 rounded-[30px] shadow-sm hover:bg-white hover:shadow-md transition-all"
>
  <FiArrowLeft className="text-xl text-gray-600" />
  <span className="font-medium text-gray-700">Back to Albums</span>
</Link>


      {album && (
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow-md mb-4">
          <div className="mb-2 sm:mb-0">
            <h3 className="text-lg font-semibold">{album.title}</h3>
            {user && (
              <div className="text-sm text-gray-600">
                By {user.name} ({user.email})
              </div>
            )}
          </div>
          <div className="text-sm text-gray-600 font-medium">
            Total Photos: {total}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center text-gray-500">Loading photos...</div>
      )}
      {error && <div className="text-center text-red-600">{error}</div>}

      {/* Masonry-style layout */}
      <div className="columns-2 sm:columns-3 md:columns-4 gap-4 space-y-4">
        {photos.map((p, index) => (
          <PhotoCard
            key={p.id}
            photo={p}
            index={index} // for staggered fade-in
            onOpen={() => setSelected(p)}
          />
        ))}
      </div>

      {total > LIMIT && (
        <div className="mt-6 flex justify-center">
          <Pagination page={page} setPage={setPage} total={total} limit={LIMIT} />
        </div>
      )}

      {selected && <PhotoModal photo={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
