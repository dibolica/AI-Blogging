import express from "express";
import {
  createBlog,
  getBlogs,
  generateBlogWithAI,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getBlogs);
router.post("/", createBlog);
router.post("/generate", generateBlogWithAI);

export default router;
