import fs from "fs";
import imagekit from "../configs/imagekit.js";
import Blog from "../models/Blogs.js";
import Comment from "../models/Comment.js";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";  // ✅ NEW Gemini SDK
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ---------------------------------------
// Add Blog
// ---------------------------------------
export const addBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
    const imageFile = req.file;

    if (!title || !description || !category || !imageFile) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    const fileBuffer = fs.readFileSync(imageFile.path);
    const uploadResponse = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/blogs",
    });

    const optimizedImageUrl = imagekit.url({
      path: uploadResponse.filePath,
      transformation: [{ quality: "auto" }, { format: "webp" }, { width: "1280" }],
    });

    await Blog.create({
      title,
      subTitle,
      description,
      category,
      image: optimizedImageUrl,
      isPublished,
    });

    res.json({ success: true, message: "Blog added successfully" });
  } catch (error) {
    console.error("Add Blog Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Get All Blogs
// ---------------------------------------
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json({ success: true, blogs });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Get Single Blog
// ---------------------------------------
export const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) return res.json({ success: false, message: "Blog not found" });
    res.json({ success: true, blog });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Delete Blog
// ---------------------------------------
export const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.body;
    await Blog.findByIdAndDelete(id);
    await Comment.deleteMany({ blog: id });
    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Toggle Publish/Unpublish
// ---------------------------------------
export const togglePublish = async (req, res) => {
  try {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    if (!blog) return res.json({ success: false, message: "Blog not found" });
    blog.isPublished = !blog.isPublished;
    await blog.save();
    res.json({ success: true, message: "Blog publish status updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Add Comment
// ---------------------------------------
export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body;
    if (!blog || !name || !content)
      return res.json({ success: false, message: "All fields are required" });
    await Comment.create({ blog, name, content });
    res.json({ success: true, message: "Comment added for review" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// Get Blog Comments
// ---------------------------------------
export const getBlogComments = async (req, res) => {
  try {
    const { blogId } = req.body;
    const comments = await Comment.find({ blog: blogId, isApproved: true }).sort({
      createdAt: -1,
    });
    res.json({ success: true, comments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ---------------------------------------
// ✅ Generate AI Content (Gemini 1.5 - Fixed for v1 endpoint)
// ---------------------------------------
export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, message: "Prompt is required" });
    }

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim();
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ success: false, message: "Missing GEMINI_API_KEY" });
    }

    // ✅ Force correct endpoint
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY, {
      apiEndpoint: "https://generativelanguage.googleapis.com/v1",
    });

    const model = genAI.getGenerativeModel({
      model: "models/gemini-1.5-flash",
    });

    const result = await model.generateContent(`Write a detailed blog on: ${prompt}`);
    const text = result.response.text();

    return res.json({ success: true, content: text });
  } catch (error) {
    console.error("Gemini SDK Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Gemini API failed.",
    });
  }
};
