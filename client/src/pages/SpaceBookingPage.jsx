import { useState } from "react";

const SPACES = [
  { id: "silent", label: "Silent Study Room" },
  { id: "group", label: "Group Study Room" },
  { id: "computer", label: "Computer Lab" },
  { id: "meeting", label: "Meeting Room" },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Booking failed");
      setStatus("Booking confirmed ✅");
      setForm({ space: "", date: "", startTime: "", endTime: "" });
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <div className="booking-form">
      <h1>Book a Space</h1>
      <form onSubmit={handleSubmit}>
        <select name="space" value={form.space} onChange={handleChange} required>
          <option value="">Select a space…</option>
          {SPACES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>

        <input type="date" name="date"
          value={form.date} onChange={handleChange} required />

        <input type="time" name="startTime"
          value={form.startTime} onChange={handleChange} required />

        <input type="time" name="endTime"
          value={form.endTime} onChange={handleChange} required />

        <button>Submit Booking</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}