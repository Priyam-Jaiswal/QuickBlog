import express from "express";
import { addComment, getComments } from "../controllers/commentController.js";

const router = express.Router();

// POST → Add a comment
router.post("/add", addComment);

// GET → Fetch comments for a blog
router.get("/:blogId", getComments);

export default router;
