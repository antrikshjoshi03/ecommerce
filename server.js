require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { connectDB } = require("./db");

const authRoutes = require("./routes/auth");
const moviesRoutes = require("./routes/movies");
const cartRoutes = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas
connectDB();

app.use(cors());
app.use(express.json());

// Serve static images for movie posters
app.use("/images", express.static(path.join(__dirname, "public/images")));

app.use("/api/auth", authRoutes);
app.use("/api/movies", moviesRoutes);
app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CatchMyFlick backend server is running successfully!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
