import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import userRoutes from "./src/routes/userRoutes.js";

import helmet from "helmet";
import cors from "cors";

import path from "path";

import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  }),
); // Adds secure HTTP headers
// app.use(cors({
//     origin: [
//         'https://lapfixindia.com',
//         'https://www.lapfixindia.com',
//         'https://lapfixadmin.netlify.app',
//         'http://localhost:3000'
//     ],
//     methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//     allowedHeaders: ['Authorization', 'Content-Type'],
// }));

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  }),
);

app.use(express.json());

app.use("/users", userRoutes);

app.use(
  "/uploads",
  express.static(path.join(__dirname, "public/uploads"), {
    setHeaders: (res, path) => {
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
      res.setHeader("Access-Control-Allow-Origin", "*");
    },
  }),
);

app.get("/", (req, res) => {
  res.send("Hello from Elastic Beanstalk Node.js app!");
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
