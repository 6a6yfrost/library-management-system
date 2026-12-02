import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
import { fetchBooks, fetchGenres } from "../api";

export default function Homepage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchBooks()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    fetchGenres().then(setGenres).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesSearch =
        !q ||
        book.title?.toLowerCase().includes(q) ||
        book.author?.toLowerCase().includes(q);
      const matchesGenre =
        !genreId || String(book.genreId) === String(genreId);
      return matchesSearch && matchesGenre;
    });
  }, [books, query, genreId]);

  if (loading) return <p className="loading">Loading books…</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <main>
      <div className="catalog-controls">
        <SearchBar value={query} onChange={setQuery} />
        <select
          className="genre-filter"
          value={genreId}
          onChange={(event) => setGenreId(event.target.value)}
          aria-label="Filter by genre"
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>
      {filtered.length === 0 ? (
        <p className="empty">No books match “{query}”.</p>
      ) : (
        <BookGrid books={filtered} />
      )}
    </main>
  );
}