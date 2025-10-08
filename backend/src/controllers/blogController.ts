import blogModel from "../models/blogModel";
import { Request, Response } from "express";
import mongoose from "mongoose";


export const createBlog = async (req: Request, res: Response) => {
  try {
    const { title, author, description } = req.body;
    if (!title || !author || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newBlog = await blogModel.create({ title, author, description });
    res.status(201).json(newBlog);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
export const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const blogs = await blogModel.find().select('-_id -description ');
    res.json(blogs);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};


export const getBlogById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid Blog ID" });

    const blog = await blogModel.findById(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json(blog);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};


export const updateBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid Blog ID" });

    const { title, author, description } = req.body;
    const updateData: any = {};
    if (title) updateData.title = title;
    if (author) updateData.author = author;
    if (description) updateData.description = description;

    const updatedBlog = await blogModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedBlog)
      return res.status(404).json({ message: "Blog not found" });

    res.json(updatedBlog);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteBlog = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ message: "Invalid Blog ID" });

    const deleted = await blogModel.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Blog not found" });

    res.json({ message: "Successfully Deleted", deleted });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
