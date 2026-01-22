const mongoose = require("mongoose");

// MongoDB connection URL
const mongoURL = ("mongodb+srv://sanasherinam2005_db_user:bAjtFhsYqxtaUOVR@cluster0.bajbieh.mongodb.net/?appName=Cluster0");

mongoose
  .connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
  });
















  


