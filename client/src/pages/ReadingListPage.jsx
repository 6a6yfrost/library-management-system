import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";
import BookCover from "../components/BookCover";

export default function ReadingListPage() {
  const { items, removeBook, clearList } = useReadingList();

  if (items.length === 0) {
    return (
      <div className="reading-list empty">
        <h1>Your Reading List</h1>
        <p>No books yet. <Link to="/">Browse the library →</Link></p>
      </div>
    );
  }

  return (
    <div className="reading-list">
      <div className="header">
        <h1>Your Reading List ({items.length})</h1>
        <button className="danger" onClick={clearList}>Clear all</button>
      </div>

      <ul className="list">
        {items.map((book) => (
          <li key={book.id} className="list-item">
            <BookCover book={book} />
            <div>
              <Link to={`/books/${book.id}`}>{book.title}</Link>
              <p>{book.author}</p>
            </div>
            <button onClick={() => removeBook(book.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}