const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to DB
connectDB();

// Routes
app.use("/api/todos", require("./routes/todoRoutes"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
