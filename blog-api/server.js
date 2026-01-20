const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");
const cors = require("cors");
const bodyParser = require("body-parser");
const blogRoutes = require("./routes/blogRoutes");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API routes
app.use("/blogs", blogRoutes);

// Serve static front-end
app.use(express.static(path.join(__dirname, "public")));

// Serve index.html for non-API GET requests (Express 5 fix)
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/blogs")) {
    res.sendFile(path.join(__dirname, "public", "index.html"));
  } else {
    next();
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
