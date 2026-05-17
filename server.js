require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipe.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Establish connection to MongoDB
connectDB();

// Body parser middleware
app.use(express.json());

// Mount App Routes
app.use("/recipes", recipeRoutes);

// Catch-all route for unmatched endpoints
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "API Endpoint Not Found" });
});

// Centralized Global Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running in production mode on port ${PORT}`);
});
