import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
import { fetchBooks } from "../api"; // ← change if your api.js exports a different name

export default function Homepage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchBooks()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title?.toLowerCase().includes(q) ||
        b.author?.toLowerCase().includes(q)
    );
  }, [books, query]);

  if (loading) return <p className="loading">Loading books…</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <main>
      <SearchBar value={query} onChange={setQuery} />
      {filtered.length === 0 ? (
        <p className="empty">No books match “{query}”.</p>
      ) : (
        <BookGrid books={filtered} />
      )}
    </main>
  );
}