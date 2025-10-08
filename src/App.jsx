import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { fetchAlbums, fetchUsers } from "./api";
import AlbumList from "./components/AlbumList";
import SearchBar from "./components/SearchBar";
import PhotoGrid from "./components/PhotoGrid";

export default function App() {
  const [albums, setAlbums] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [a, u] = await Promise.all([fetchAlbums(), fetchUsers()]);
        setAlbums(a);
        setUsers(u);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 p-4">
        <header className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold mb-4">Photo Gallery</h1>
          <SearchBar users={users} onChange={setSelectedUser} />
        </header>

        <main className="max-w-6xl mx-auto mt-6" style={{ maxHeight: '84vh', overflowY: 'auto' }}>
          <Routes>
            {/* Album listing page */}
            <Route
              path="/"
              element={
                <>
                  {loading && <div>Loading albums...</div>}
                  {error && <div className="text-red-600">Error: {error}</div>}
                  {!loading && !error && (
                    <AlbumList
                      albums={albums}
                      users={users}
                      filterUserId={selectedUser}
                    />
                  )}
                </>
              }
            />

            {/* Album details -> photos */}
            <Route path="/albums/:albumId" element={<PhotoGrid />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
