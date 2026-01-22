const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import DB connection
require("./connection");

// Import Model
const Blog = require("./model");

const app = express();
const PORT = 3001;

// Middlewares
app.use(express.json());
app.use(cors());

// Test API
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Add Blog API
app.post("/add", async (req, res) => {
  try {
    const { title, content, img_url } = req.body;

    const newBlog = new Blog({
      title,
      content,
      img_url,
    });

    await newBlog.save();

    res.status(201).json({
      message: "Blog added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error adding blog",
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});


