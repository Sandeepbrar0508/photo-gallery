export const API_BASE_URL = "https://jsonplaceholder.typicode.com";

// generic fetch wrapper
async function apiRequest(endpoint, options = {}) {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// fetch all albums
export function fetchAlbums() {
  return apiRequest("/albums");
}

// fetch single album by id
export function fetchAlbumById(id) {
  return apiRequest(`/albums/${id}`);
}

// fetch all users
export function fetchUsers() {
  return apiRequest("/users");
}

// fetch single user by id
export function fetchUserById(id) {
  return apiRequest(`/users/${id}`);
}

// fetch photos for an album with pagination
export async function fetchPhotosByAlbum(albumId, page = 1, limit = 20) {
  const start = (page - 1) * limit;
  const res = await fetch(
    `${API_BASE_URL}/photos?albumId=${albumId}&_start=${start}&_limit=${limit}`
  );

  if (!res.ok) {
    throw new Error(`Failed to load photos for album ${albumId}`);
  }

  const data = await res.json();
  const total = parseInt(res.headers.get("x-total-count"), 10) || 0;

  return { data, total };
}
