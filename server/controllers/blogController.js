import { Blog } from "../models/Blog.js";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Create Blog
export const createBlog = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.json(blog);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Fetch All Blogs
export const getBlogs = async (req, res) => {
  const blogs = await Blog.findAll({ order: [["createdAt", "DESC"]] });
  res.json(blogs);
};

// AI Blog Generator
export const generateBlogWithAI = async (req, res) => {
  const { topic } = req.body;
  if (!topic) return res.status(400).json({ error: "Topic required" });

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Write a detailed blog post about "${topic}" with proper introduction, body, and conclusion.`,
        },
      ],
    });

    const aiContent = response.choices[0].message.content;
    res.json({ title: `AI Blog: ${topic}`, content: aiContent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
