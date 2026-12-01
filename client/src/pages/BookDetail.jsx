import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";
import { fetchBook } from "../api"; // adjust to your existing api.js helper

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { items, addBook, removeBook } = useReadingList();

  useEffect(() => {
    fetchBook(id).then(setBook).catch(console.error);
  }, [id]);

  if (!book) return <p>Loading…</p>;

  const inList = items.some((b) => b.id === book.id);

  return (
    <div className="book-detail">
      <h1>{book.title}</h1>
      <p><em>{book.author}</em></p>
      <p>{book.description}</p>

      <button onClick={() => (inList ? removeBook(book.id) : addBook(book))}>
        {inList ? "Remove from Reading List" : "Add to Reading List"}
      </button>

      {/* Protected borrow request — only visible with a token */}
      <Link to="/borrow-request" className="borrow-btn">
        Request to Borrow
      </Link>
    </div>
  );
}