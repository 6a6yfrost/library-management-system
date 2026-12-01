import { Link } from "react-router-dom";
import BookCover from "./BookCover";
import { useReadingList } from "../context/ReadingListContext";

export default function BookCard({ book }) {
  const { items, addBook, removeBook } = useReadingList();
  const inList = items.some((b) => b.id === book.id);

  const toggle = (e) => {
    e.preventDefault(); // don't navigate when clicking the button
    inList ? removeBook(book.id) : addBook(book);
  };

  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <BookCover book={book} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <button onClick={toggle} className={inList ? "in-list" : ""}>
        {inList ? "✓ In Reading List" : "+ Add to Reading List"}
      </button>
    </Link>
  );
}