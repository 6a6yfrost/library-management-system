import { useEffect, useState } from "react";
import { createBook, createGenre, fetchGenres } from "../api";

export default function ManageCatalogPage() {
  const [genres, setGenres] = useState([]);
  const [genreForm, setGenreForm] = useState({ name: "", description: "" });
  const [bookForm, setBookForm] = useState({
    title: "",
    author: "",
    isbn: "",
    totalCopies: 1,
    availableCopies: 1,
    genreId: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadGenres = () =>
    fetchGenres()
      .then((items) => {
        setGenres(items);
        setBookForm((current) =>
          current.genreId ? current : { ...current, genreId: items[0]?.id || "" }
        );
      })
      .catch((err) => setError(err.message));

  useEffect(() => {
    loadGenres();
  }, []);

  const addGenre = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      await createGenre(genreForm);
      setGenreForm({ name: "", description: "" });
      setMessage("Genre added.");
      await loadGenres();
    } catch (err) {
      setError(err.message);
    }
  };

  const addBook = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      await createBook({
        ...bookForm,
        genreId: Number(bookForm.genreId),
        totalCopies: Number(bookForm.totalCopies),
        availableCopies: Number(bookForm.availableCopies),
      });
      setBookForm({
        title: "",
        author: "",
        isbn: "",
        totalCopies: 1,
        availableCopies: 1,
        genreId: genres[0]?.id || "",
      });
      setMessage("Book added.");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="catalog-manager">
      <h1>Manage Catalog</h1>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <div className="manager-grid">
        <form className="manager-card" onSubmit={addGenre}>
          <h2>Add Genre</h2>
          <label>
            Genre name
            <input
              value={genreForm.name}
              onChange={(event) =>
                setGenreForm({ ...genreForm, name: event.target.value })
              }
              required
            />
          </label>
          <label>
            Description
            <textarea
              value={genreForm.description}
              onChange={(event) =>
                setGenreForm({ ...genreForm, description: event.target.value })
              }
            />
          </label>
          <button type="submit">Add genre</button>
        </form>

        <form className="manager-card" onSubmit={addBook}>
          <h2>Add Book</h2>
          <label>
            Title
            <input
              value={bookForm.title}
              onChange={(event) =>
                setBookForm({ ...bookForm, title: event.target.value })
              }
              required
            />
          </label>
          <label>
            Author
            <input
              value={bookForm.author}
              onChange={(event) =>
                setBookForm({ ...bookForm, author: event.target.value })
              }
              required
            />
          </label>
          <label>
            ISBN
            <input
              value={bookForm.isbn}
              onChange={(event) =>
                setBookForm({ ...bookForm, isbn: event.target.value })
              }
              minLength={10}
              maxLength={20}
              required
            />
          </label>
          <label>
            Genre
            <select
              value={bookForm.genreId}
              onChange={(event) =>
                setBookForm({ ...bookForm, genreId: event.target.value })
              }
              required
            >
              <option value="">Choose a genre</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </label>
          <div className="copy-fields">
            <label>
              Total copies
              <input
                type="number"
                min="1"
                value={bookForm.totalCopies}
                onChange={(event) =>
                  setBookForm({ ...bookForm, totalCopies: event.target.value })
                }
              />
            </label>
            <label>
              Available copies
              <input
                type="number"
                min="0"
                value={bookForm.availableCopies}
                onChange={(event) =>
                  setBookForm({ ...bookForm, availableCopies: event.target.value })
                }
              />
            </label>
          </div>
          <button type="submit">Add book</button>
        </form>
      </div>
    </main>
  );
}
