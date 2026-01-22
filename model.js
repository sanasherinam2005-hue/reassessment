const mongoose = require("mongoose");

// Create Schema
const schema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  img_url: {
    type: String,
    required: true,
  },
});

// Create Model
const Blog = mongoose.model("Blog", schema);

// Export Model
module.exports = Blog;

