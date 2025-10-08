import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import blogRoutes from "./routes/blogRoutes";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

console.log("MONGO_URL =>", process.env.MONGO_URL);
console.log("PORT =>", process.env.PORT);

const PORT = process.env.PORT;
const MONGO = process.env.MONGO_URL as string;

app.use("/api/blogs", blogRoutes);
console.log(MONGO);

app.get("/", (req, res) => {
  res.send("API is running...");
});

mongoose
  .connect(MONGO)
  .then(() => {
    console.log("MongoDB connected successfully");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
