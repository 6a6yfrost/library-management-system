const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');

export const API_URL = `${API_ORIGIN}/api`;

export async function fetchBooks() {
  const response = await fetch(`${API_URL}/books`);
  if (!response.ok) throw new Error(`Failed to load books (${response.status})`);
  const payload = await response.json();
  return Array.isArray(payload) ? payload : payload.data;
}

export async function fetchBook(id) {
  const response = await fetch(`${API_URL}/books/${id}`);
  if (!response.ok) throw new Error(`Failed to load book (${response.status})`);
  return response.json();
}

export async function fetchGenres() {
  const response = await fetch(`${API_URL}/genres`);
  if (!response.ok) throw new Error(`Failed to load genres (${response.status})`);
  return response.json();
}

export async function createGenre(data) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/genres`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || `Failed to add genre (${response.status})`);
  }
  return response.json();
}

export async function createBook(data) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.message || `Failed to add book (${response.status})`);
  }
  return response.json();
}
