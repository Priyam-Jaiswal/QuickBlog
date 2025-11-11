import Comment from "../models/Comment.js";

export const addComment = async (req, res) => {
  try {
    const { blogId, name, content } = req.body;

    if (!blogId || !name || !content) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newComment = new Comment({
      blog: blogId,
      name,
      content,
    });

    await newComment.save();
    res.json({ success: true, message: "Comment added successfully!" });
  } catch (error) {
    console.error("Add Comment Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getComments = async (req, res) => {
  try {
    const { blogId } = req.params;
    const comments = await Comment.find({ blog: blogId }).sort({ createdAt: -1 });
    res.json({ success: true, comments });
  } catch (error) {
    console.error("Get Comment Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
