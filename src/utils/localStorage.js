const FAVORITES_KEY = 'photo_gallery_favs_v1';

export function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

export function saveFavorites(list) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
}

export function toggleFavorite(id) {
  const favs = new Set(loadFavorites());
  if (favs.has(id)) favs.delete(id);
  else favs.add(id);
  saveFavorites(Array.from(favs));
  return Array.from(favs);
}
