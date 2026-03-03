const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const app = express();

app.use(cors());
app.use(express.json());
dotenv.config();

const db = process.env.MONGO_URI || "mongodb://localhost:27017/civic-pulse";
mongoose
  .connect(db)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/feedback", require("./routes/feedbackRoutes")); 
app.use("/api/complaints", require("./routes/complaintRoutes")); 

app.listen(5000, () => console.log("Server running on http://localhost:5000"))