import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { sequelize } from "./config/db.js";
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => res.send("AI Blogging Backend is running 🚀"));
app.use("/api/blogs", blogRoutes);
app.use("/api/auth", authRoutes);

sequelize.authenticate()
  .then(() => console.log("✅ Database connected successfully"))
  .catch((err) => console.error("❌ Database connection failed:", err.message));

const PORT = process.env.PORT || 7114;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
});
