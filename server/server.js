require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const quotesRouter = require("./routes/quotes");
const servicesRouter = require("./routes/services");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/roofing-website")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Roofing Website API - Backend running" });
});

app.use("/api/quotes", quotesRouter);
app.use("/api/services", servicesRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!", message: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
