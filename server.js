const express = require("express");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
app.use(express.json());

// Use global middleware
app.use(logger);

// Routes
app.use("/api/users", require("./routes/userRoutes"));

// Error handling middleware (must be last)
app.use(errorHandler);

app.listen(5000, () => console.log("Server running on port 5000"));
