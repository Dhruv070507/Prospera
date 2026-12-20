
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import prisma from "./config/prisma.js";

// Loading environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Auth Service is running"
  });
});

// Starting the server
const PORT = process.env.PORT || 5001;

prisma.$connect()
  .then(() => {
    console.log("PostgreSQL connected successfully");
  })
  .catch((error) => {
    console.error("PostgreSQL connection failed:", error);
  });

app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});
