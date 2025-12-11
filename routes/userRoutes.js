const express = require("express");
const validateUser = require("../middlewares/validateUser");

const router = express.Router();

// Apply route-level middleware
router.post("/create", validateUser, (req, res) => {
  res.json({
    message: "User created successfully",
    user: req.body
  });
});

// Example route that throws an error
router.get("/error", (req, res) => {
  throw new Error("Something went wrong!");
});

module.exports = router;
