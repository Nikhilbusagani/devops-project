const express = require("express");
const mongoose = require("mongoose");

const app = express();   // ✅ REQUIRED

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// mongo connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));

// health route
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

// routes
require("./tutorial.routes")(app);

// start server
const PORT = 8080;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
