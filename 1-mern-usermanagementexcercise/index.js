require("dotenv").config();
const express = require("express");
const connectDB = require("./1-mern-usermanagementexercise/config/db");
const userRoutes = require("./1-mern-usermanagementexercise/routes/userRoutes");
const errorMiddleware = require("./1-mern-usermanagementexercise/middleware/middleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Body parser middleware
app.use(express.json());

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});

// User CRUD routes
app.use("/api/users", userRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Central error handling middleware (must be registered last)
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});