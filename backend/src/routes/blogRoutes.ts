import express from "express";
import {
  createBlog,
  getBlogById,
  updateBlog,
  deleteBlog,
  getAllBlogs, // new function
} from "../controllers/blogController";

const router = express.Router();

// Fetch all blogs
router.get('/', getAllBlogs);

// Create a new blog
router.post('/', createBlog);

// Get, Update, Delete by ID
router.get('/:id', getBlogById);
router.put('/:id', updateBlog);
router.delete('/:id', deleteBlog);

export default router;
