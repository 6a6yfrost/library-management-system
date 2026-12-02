import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import bookingRoutes from "./routes/booking.js";
import borrowRoutes from "./routes/borrowrequest.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/borrow-requests", borrowRoutes);

app.listen(5000, () => console.log("Server on :5000"));