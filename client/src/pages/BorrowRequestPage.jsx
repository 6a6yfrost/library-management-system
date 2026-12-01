import { useState } from "react";
import { useReadingList } from "../context/ReadingListContext";

export default function BorrowRequestPage() {
  const { items, clearList } = useReadingList();
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      setStatus("Your reading list is empty.");
      return;
    }
    setStatus("Submitting…");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/borrow-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookIds: items.map((b) => b.id) }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("✅ Borrow request submitted!");
      clearList();
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <div className="borrow-form">
      <h1>Submit Borrow Request</h1>
      <p>{items.length} book(s) in your list.</p>
      <form onSubmit={handleSubmit}>
        <button disabled={items.length === 0}>Submit Request</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}